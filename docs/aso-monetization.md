# ASO 赛道变现清单

目标：自然搜索流量 → AdSense +（可选）ASO 工具联盟。

## 已就绪

| 项目 | 说明 |
| --- | --- |
| 赛道 | `site.config.mjs` 已切到 CPP / 自然搜索 / ASO 工具 |
| 支柱文 | `cpp-organic-keywords-playbook`、`aso-tools-cpp-stack-guide`（中英） |
| 工具页 | `/tools/`、`/en/tools/`，读取 `site.tools` |
| 日更引擎 | 选题偏向 CPP/关键词/工具/Ads/竞品，并注入工具库 |
| AdSense | 沿用现有 `ads` 配置与 `enable-ads.mjs` |

## 你需要手动完成

1. **Search Console / 百度站长**：提交 sitemap，验证码写入 `analytics.*`。
2. **联盟账号**：ASO.dev / AppTweak / MobileAction 等若有 Partner 计划，把链接写入对应 `affiliateUrl`。
3. **AdSense 广告单元**：有 slot ID 后跑 `node scripts/enable-ads.mjs ...`。
4. **外链与社群**：把支柱文发到独立开发者社群、ASO 交流群（遵守各平台推广规则）。

## 内容节奏建议

- 每周至少 1 篇 CPP / 关键词实操（日更脚本可覆盖）。
- 每月 1 篇工具对比或套餐变更说明（易获取搜索与回访）。
- 官方规则变更时优先更新支柱文 `updatedDate`，保护排名。
