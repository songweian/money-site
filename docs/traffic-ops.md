# 流量运营手册（Cloudflare 数据驱动）

目标：用 Cloudflare + 搜索引擎数据闭环「内容生产 → 收录 → 点击 → 停留 → 变现」。

> 当前 Agent 环境未授权 Cloudflare MCP；本手册用 Dashboard / API Token 完成同等操作。仓库内 `npm run traffic:report` 可在无 MCP 时做本地缺口分析，有 Token 时再拉 GraphQL。

## 0. 公开探测结论（2026-12-08）

| 信号 | 现状 | 影响 |
| --- | --- | --- |
| `https://loc.opengear.org` | HTTP 200，Astro 静态站 | 正常 |
| `cf-cache-status` | `DYNAMIC`（HTML） | HTML 未走 zone 边缘缓存，TTFB/爬虫效率偏弱 |
| `Cache-Control` | 默认 `max-age=0, must-revalidate` | 仓库已加 `public/_headers`（`s-maxage=86400`） |
| Web Analytics token | 空 | 无法按页面看真实访问 |
| GSC / 百度验证 | 空 | 无法看展示与点击，选题盲目 |
| 内容结构 | 中文 105 篇；`ai-tools` 51 篇，其余栏目约 13–14 篇 | 栏目失衡，长尾覆盖不均 |
| 英文镜像 | 16 篇 | 国际/AI 引用覆盖不足 |

## 1. 必做：Cloudflare Dashboard（一次性）

### 1.1 HTML 边缘缓存 Cache Rule

Pages 内建缓存不会把 HTML 标成 zone cache HIT。需要在 **opengear.org** zone：

1. Caching → Cache Rules → Create rule  
2. 匹配：`(http.host eq "loc.opengear.org")`  
3. Then：
   - Cache eligibility: **Eligible for cache**
   - Edge TTL: **Use cache-control header if present**
   - Browser TTL: Respect origin
4. 部署后连续两次：

```bash
curl -sI https://loc.opengear.org/ | grep -iE 'cf-cache-status|cache-control|age'
curl -sI https://loc.opengear.org/ | grep -iE 'cf-cache-status|cache-control|age'
```

期望第二次出现 `cf-cache-status: HIT`（或至少不再长期 `DYNAMIC`）。

> 注意：自定义域上的 Cache Rule 与 Pages 内建缓存是两套；部署新版本后若短时看到旧 HTML，把 Edge TTL 调短或对首页手动 Purge。

### 1.2 Web Analytics

1. Analytics & logs → Web Analytics → Add a site（`loc.opengear.org`）  
2. 复制 token → 写入 `site.config.mjs` 的 `analytics.cloudflareToken`  
3. 合并部署后，BaseLayout 会自动注入 beacon

### 1.3 API Token（给本机 / CI 拉数）

权限建议：Account Analytics Read、Zone Analytics Read、Zone → Cache Purge（可选）。

```bash
export CLOUDFLARE_API_TOKEN=...
export CLOUDFLARE_ACCOUNT_ID=...
export CLOUDFLARE_ZONE_ID=...   # 域名概览右侧
npm run traffic:report
```

## 2. 搜索引擎收录

| 渠道 | 动作 |
| --- | --- |
| Google Search Console | 验证属性，提交 `https://loc.opengear.org/sitemap-index.xml`，验证码写入 `analytics.googleSiteVerification` |
| 百度站长 | 同上，验证码写入 `analytics.baiduSiteVerification` |
| IndexNow | 仓库已配置 key；部署后跑 `npm run notify:index`（CI 已接） |
| AI 抓取 | 已提供 `/llms.txt`，robots 允许主流 AI bot |

## 3. 内容侧提流节奏

1. **每日**：保持 `daily-content` 双语产出。  
2. **优先弱势栏目**：`automation` / `devops` / `prompt` / `productivity`（生成脚本会自动加权）。  
3. **高意图长尾**：工具对比、定价限额、迁移清单、可复制提示词模板。  
4. **每周**：`npm run traffic:report`，按 P0 动作改配置或补稿。  
5. **广告**：流量未稳前勿加密广告位；先收录与 CWV。

## 4. 周复盘清单

- [ ] CF Web Analytics：Top 落地页、跳出、国家/地区  
- [ ] GSC：高展示低点击标题 → 改 title/description  
- [ ] GSC：有点击无排名上升的页面 → 补内链与更新 `updatedDate`  
- [ ] `traffic-report.json` 弱势栏目是否补齐  
- [ ] IndexNow / sitemap 是否在部署后成功  
- [ ] Cache Rule 是否仍为 HIT  

## 5. 相关命令

```bash
npm run traffic:report   # 本地缺口 +（可选）CF GraphQL
npm run notify:index     # IndexNow + sitemap ping
npm run seo:audit        # 构建后 SEO 自检
npm run gen -- --topic=automation
```
