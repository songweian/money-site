#!/usr/bin/env node
/**
 * 流量运营报告（可在无 Cloudflare MCP 时使用）
 * ---------------------------------------------------------------
 * 1) 本地内容缺口分析（永远可用）
 * 2) 若存在 CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID，则尝试拉取
 *    GraphQL 请求量 / 缓存命中，输出可执行建议
 *
 * 用法：
 *   npm run traffic:report
 *   npm run traffic:report -- --days=7
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, readDirFiles } from './lib/util.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CACHE = path.join(ROOT, '.content-cache');
const { site } = await import(path.join(ROOT, 'site.config.mjs'));

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=').slice(1).join('=') : def;
};
const days = Math.min(30, Math.max(1, Number(arg('days', '7'))));

function loadPosts() {
  return readDirFiles(path.join(ROOT, 'src/content/posts')).map((file) => {
    const raw = fs.readFileSync(file, 'utf8');
    const { data } = parseFrontmatter(raw);
    return {
      slug: path.basename(file).replace(/\.mdx?$/, ''),
      title: data.title ?? '',
      topic: data.topic ?? '',
      keyword: data.keyword ?? '',
      pubDate: data.pubDate ?? '',
      hasEn: fs.existsSync(path.join(ROOT, 'src/content/en', path.basename(file))),
    };
  });
}

function localGapReport(posts) {
  const byTopic = Object.fromEntries(site.niche.topics.map((t) => [t.slug, 0]));
  for (const p of posts) if (byTopic[p.topic] != null) byTopic[p.topic] += 1;

  const total = posts.length || 1;
  const avg = total / site.niche.topics.length;
  const underfilled = site.niche.topics
    .map((t) => ({ ...t, count: byTopic[t.slug] || 0, gap: avg - (byTopic[t.slug] || 0) }))
    .filter((t) => t.count < avg * 0.85)
    .sort((a, b) => a.count - b.count);

  const enCoverage = posts.filter((p) => p.hasEn).length;
  const seedsMissing = site.niche.keywordSeeds.filter(
    (seed) => !posts.some((p) => (p.keyword || '').includes(seed) || (p.title || '').includes(seed))
  );

  const actions = [];
  if (underfilled.length) {
    actions.push({
      priority: 'P0',
      title: '补齐弱势栏目',
      detail: underfilled
        .map((t) => `${t.name}(${t.slug}) 仅 ${t.count} 篇，均值约 ${avg.toFixed(1)}`)
        .join('；'),
      command: `node scripts/generate-content.mjs --count=2 --topic=${underfilled[0].slug}`,
    });
  }
  if (enCoverage / total < 0.35) {
    actions.push({
      priority: 'P1',
      title: '提高英文镜像覆盖',
      detail: `英文覆盖 ${enCoverage}/${posts.length}（${((enCoverage / total) * 100).toFixed(0)}%）。英文页利于 Google 国际流量与 AI 引用。`,
      command: '保持每日生成中英双语；对高潜中文旧文可补英文版',
    });
  }
  if (!site.analytics?.cloudflareToken) {
    actions.push({
      priority: 'P0',
      title: '接入 Cloudflare Web Analytics',
      detail: 'site.analytics.cloudflareToken 为空，无法闭环看哪些页在涨。Dashboard → Analytics & logs → Web Analytics 创建站点后填入 token。',
      command: '编辑 site.config.mjs → analytics.cloudflareToken',
    });
  }
  if (!site.analytics?.googleSiteVerification) {
    actions.push({
      priority: 'P0',
      title: '接入 Google Search Console',
      detail: '验证码未配置。提交 sitemap 后才能看展示/点击，指导选题。',
      command: '把验证码写入 site.analytics.googleSiteVerification',
    });
  }
  if (!site.analytics?.baiduSiteVerification) {
    actions.push({
      priority: 'P1',
      title: '接入百度站长',
      detail: '中文站国内流量主要来自百度；提交 sitemap 与主动推送。',
      command: '把验证码写入 site.analytics.baiduSiteVerification',
    });
  }
  actions.push({
    priority: 'P0',
    title: 'Cloudflare zone 开启 HTML Cache Rule',
    detail:
      '公开探测显示 HTML 为 cf-cache-status: DYNAMIC。Pages 默认不把 HTML 标为可缓存；需在 opengear.org zone 建 Cache Rule：host=loc.opengear.org → Eligible for cache，Edge TTL 跟随 Cache-Control。仓库已提供 public/_headers（s-maxage=86400）。',
    command: 'Cloudflare Dashboard → Caching → Cache Rules（见 docs/traffic-ops.md）',
  });
  if (seedsMissing.length) {
    actions.push({
      priority: 'P2',
      title: '覆盖尚未成文的关键词种子',
      detail: seedsMissing.slice(0, 8).join('、'),
      command: 'npm run gen',
    });
  }
  actions.push({
    priority: 'P1',
    title: '部署后 IndexNow / sitemap ping',
    detail: '加速 Bing 等引擎发现新稿；CI 部署步骤已可调用 npm run notify:index',
    command: 'npm run notify:index',
  });

  return {
    generatedAt: new Date().toISOString(),
    site: site.url,
    posts: posts.length,
    topicCounts: byTopic,
    enCoverage,
    underfilled,
    seedsMissing,
    actions,
  };
}

async function fetchCfGraphql(token, accountId) {
  // 尽量不依赖 zone 配置：用 Pages 项目部署信息做存活检查，并提示 GraphQL 需要 zone tag
  const zoneHint = process.env.CLOUDFLARE_ZONE_ID || '';
  if (!zoneHint) {
    return {
      ok: false,
      reason:
        '已检测到 CLOUDFLARE_API_TOKEN，但缺少 CLOUDFLARE_ZONE_ID。可在 Dashboard → 域名概览右侧复制 Zone ID 后重试，以拉取请求量与缓存命中。',
    };
  }

  const end = new Date();
  const start = new Date(end.getTime() - days * 86400000);
  const query = `
    query($zoneTag: string!, $start: Time!, $end: Time!) {
      viewer {
        zones(filter: { zoneTag: $zoneTag }) {
          httpRequests1dGroups(limit: 40, filter: { date_geq: $start, date_lt: $end }) {
            dimensions { date }
            sum {
              requests
              cachedRequests
              pageViews
              threats
              bytes
              cachedBytes
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: {
        zoneTag: zoneHint,
        start: start.toISOString().slice(0, 10),
        end: end.toISOString().slice(0, 10),
      },
    }),
  });

  const json = await res.json();
  if (!res.ok || json.errors?.length) {
    return {
      ok: false,
      reason: `GraphQL 失败：${JSON.stringify(json.errors || json).slice(0, 400)}`,
    };
  }

  const groups = json?.data?.viewer?.zones?.[0]?.httpRequests1dGroups ?? [];
  const totals = groups.reduce(
    (acc, g) => {
      acc.requests += g.sum.requests || 0;
      acc.cachedRequests += g.sum.cachedRequests || 0;
      acc.pageViews += g.sum.pageViews || 0;
      acc.threats += g.sum.threats || 0;
      acc.bytes += g.sum.bytes || 0;
      return acc;
    },
    { requests: 0, cachedRequests: 0, pageViews: 0, threats: 0, bytes: 0 }
  );
  const cacheRatio = totals.requests ? totals.cachedRequests / totals.requests : 0;

  const cfActions = [];
  if (cacheRatio < 0.5) {
    cfActions.push({
      priority: 'P0',
      title: '缓存命中率偏低',
      detail: `近 ${days} 天缓存命中 ${(cacheRatio * 100).toFixed(1)}%。确认 Cache Rule 已生效，并避免在 HTML 上设置 private/no-store。`,
    });
  }
  if (totals.pageViews < 100) {
    cfActions.push({
      priority: 'P0',
      title: '页面浏览量仍处冷启动',
      detail: `近 ${days} 天 pageViews=${totals.pageViews}。优先做收录（GSC/百度/IndexNow）与高意图长尾，而不是加广告位密度。`,
    });
  }

  return {
    ok: true,
    accountId,
    zoneId: zoneHint,
    days,
    totals,
    cacheRatio,
    series: groups.map((g) => ({ date: g.dimensions.date, ...g.sum })),
    actions: cfActions,
  };
}

async function main() {
  fs.mkdirSync(CACHE, { recursive: true });
  const posts = loadPosts();
  const local = localGapReport(posts);

  const token = process.env.CLOUDFLARE_API_TOKEN || '';
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || '';
  let cloudflare = { ok: false, reason: '未配置 CLOUDFLARE_API_TOKEN（本机/CI secrets）' };
  if (token && accountId) {
    try {
      cloudflare = await fetchCfGraphql(token, accountId);
    } catch (err) {
      cloudflare = { ok: false, reason: err.message };
    }
  }

  const report = {
    ...local,
    actions: [...(cloudflare.actions || []), ...local.actions].sort((a, b) =>
      String(a.priority).localeCompare(String(b.priority))
    ),
    cloudflare,
  };

  const out = path.join(CACHE, 'traffic-report.json');
  fs.writeFileSync(out, JSON.stringify(report, null, 2));

  console.log('─'.repeat(60));
  console.log(`流量运营报告 · ${site.title}`);
  console.log(`文章 ${report.posts} 篇 | 英文覆盖 ${report.enCoverage}`);
  console.log('栏目分布：', report.topicCounts);
  if (cloudflare.ok) {
    console.log(
      `CF 近${days}天：requests=${cloudflare.totals.requests} pageViews=${cloudflare.totals.pageViews} cache=${(
        cloudflare.cacheRatio * 100
      ).toFixed(1)}%`
    );
  } else {
    console.log(`CF 数据：${cloudflare.reason}`);
  }
  console.log('\n优先动作：');
  report.actions.slice(0, 8).forEach((a, i) => {
    console.log(`  ${i + 1}. [${a.priority}] ${a.title}`);
    console.log(`     ${a.detail}`);
    if (a.command) console.log(`     → ${a.command}`);
  });
  console.log(`\n完整报告：${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
