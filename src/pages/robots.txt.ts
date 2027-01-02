import type { APIRoute } from 'astro';
import { site } from '../../site.config.mjs';

export const GET: APIRoute = () => {
  const sitemap = new URL('/sitemap-index.xml', site.url).toString();
  // 搜索与引用类爬虫显式允许。训练偏好不在这里默认关闭，避免误伤 Gemini 等引用场景。
  const body = `User-agent: *
Allow: /
Disallow: /search/
Disallow: /en/search/

User-agent: Googlebot
Allow: /

User-agent: bingbot
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${sitemap}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
