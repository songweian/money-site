// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './site.config.mjs';

function postLastmods() {
  /** @type {Map<string, Date>} */
  const dates = new Map();
  const roots = [
    ['src/content/posts', '/posts/'],
    ['src/content/en', '/en/posts/'],
  ];
  for (const [dir, prefix] of roots) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const updated = /(?:^|\n)updatedDate:\s*['"]?([^\n'"]+)/.exec(raw)?.[1];
      const published = /(?:^|\n)pubDate:\s*['"]?([^\n'"]+)/.exec(raw)?.[1];
      const stamp = new Date((updated || published || '').trim());
      if (Number.isNaN(stamp.valueOf())) continue;
      const slug = file.replace(/\.mdx?$/, '');
      dates.set(new URL(`${prefix}${slug}/`, site.url).toString(), stamp);
    }
  }
  return dates;
}

const lastmods = postLastmods();

// Cloudflare Pages / GitHub Pages 均可直接使用静态输出
export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: {
    // 站内链接保持带斜杠，减少 301，利于收录
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  integrations: [
    sitemap({
      changefreq: 'daily',
      priority: 0.7,
      filter(page) {
        return !page.includes('/search/');
      },
      serialize(item) {
        const lastmod = lastmods.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        // 列表页权重略高
        if (item.url.endsWith(site.url + '/') || /\/topics\/[^/]+\/$/.test(item.url)) {
          item.priority = 0.9;
          item.changefreq = 'daily';
        }
        return item;
      },
    }),
  ],
  vite: {
    build: {
      // 静态资源内联阈值，减少请求数
      assetsInlineLimit: 4096,
    },
  },
});
