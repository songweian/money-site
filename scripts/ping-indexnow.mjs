#!/usr/bin/env node
/**
 * 部署后把站点地图里的 URL 提交给 IndexNow（Bing / Yandex 等）。
 * 失败不阻断部署：收录加速是增益，不是上线前提。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { site } = await import(path.join(ROOT, 'site.config.mjs'));
const key = site.indexNowKey;
if (!key) {
  console.log('未配置 indexNowKey，跳过 IndexNow');
  process.exit(0);
}

const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('未找到 dist/sitemap-0.xml，请先构建');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const host = new URL(site.url).host;

const body = {
  host,
  key,
  keyLocation: `${site.url}/${key}.txt`,
  urlList: urls.slice(0, 10000),
};

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  console.log(`IndexNow ${res.status}，提交 ${body.urlList.length} 个 URL`);
  if (!res.ok) process.exitCode = 0;
} catch (err) {
  console.warn('IndexNow 提交失败（已忽略）:', err);
}
