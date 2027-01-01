#!/usr/bin/env node
/**
 * 部署后通知搜索引擎：IndexNow（Bing/Yandex 等）+ Google/Bing sitemap ping。
 * 用法：
 *   node scripts/notify-index.mjs              # 提交 sitemap + 最近变更 URL
 *   node scripts/notify-index.mjs --urls=a,b   # 指定 URL
 *   node scripts/notify-index.mjs --dry-run
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const { site } = await import(path.join(ROOT, 'site.config.mjs'));

const argv = process.argv.slice(2);
const dryRun = argv.includes('--dry-run');
const arg = (name) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=').slice(1).join('=') : '';
};

const host = new URL(site.url).host;
const key = site.seo?.indexNowKey || '';
const keyLocation = key ? `${site.url.replace(/\/$/, '')}/${key}.txt` : '';

function collectRecentUrls(limit = 40) {
  const postsDir = path.join(ROOT, 'src/content/posts');
  if (!fs.existsSync(postsDir)) return [];
  const files = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const full = path.join(postsDir, f);
      return { slug: f.replace(/\.md$/, ''), mtime: fs.statSync(full).mtimeMs };
    })
    .sort((a, b) => b.mtime - a.mtime)
    .slice(0, limit);

  const urls = [
    `${site.url}/`,
    `${site.url}/sitemap-index.xml`,
    ...files.map((f) => `${site.url}/posts/${f.slug}/`),
  ];
  // 若存在英文镜像，一并提交
  const enDir = path.join(ROOT, 'src/content/en');
  for (const f of files) {
    if (fs.existsSync(path.join(enDir, `${f.slug}.md`))) {
      urls.push(`${site.url}/en/posts/${f.slug}/`);
    }
  }
  return [...new Set(urls)];
}

async function pingSitemap() {
  const sitemap = `${site.url}/sitemap-index.xml`;
  const targets = [
    `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
    `https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
  ];
  for (const url of targets) {
    if (dryRun) {
      console.log(`[dry-run] GET ${url}`);
      continue;
    }
    try {
      const res = await fetch(url, { method: 'GET', redirect: 'follow' });
      console.log(`sitemap ping ${new URL(url).host}: ${res.status}`);
    } catch (err) {
      console.log(`sitemap ping 失败 ${new URL(url).host}: ${err.message}`);
    }
  }
}

async function submitIndexNow(urlList) {
  if (!key) {
    console.log('未配置 site.seo.indexNowKey，跳过 IndexNow');
    return;
  }
  const payload = {
    host,
    key,
    keyLocation,
    urlList: urlList.slice(0, 10000),
  };
  if (dryRun) {
    console.log('[dry-run] IndexNow', JSON.stringify({ ...payload, urlList: payload.urlList.slice(0, 5), count: payload.urlList.length }, null, 2));
    return;
  }
  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
  ];
  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      console.log(`IndexNow ${new URL(endpoint).host}: ${res.status}`);
    } catch (err) {
      console.log(`IndexNow 失败 ${endpoint}: ${err.message}`);
    }
  }
}

const extra = arg('urls')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const urls = extra.length ? extra : collectRecentUrls();

console.log('─'.repeat(60));
console.log(`提交通知：${urls.length} 个 URL  →  ${host}`);
await pingSitemap();
await submitIndexNow(urls);
console.log('完成');
