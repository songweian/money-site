---
title: "Gemini Helium 正式发布：单价不变任务便宜 37%，多步自动化与长上下文全面提效"
description: "2026年12月18日Google DeepMind 发布 Gemini Helium（API模型ID：gemini-helium），接棒仅上线五周的Gemini 4 Hydrogen。核对官方基准、Artificial Analysis独立实测、1M长上下文、Zapier自动化与低思考档幻觉率飙升，给出本周迁移与成本控制步骤。"
pubDate: 2026-12-19T06:30:00+08:00
topic: ai-tools
tags: ["Gemini", "Gemini Helium", "AI 模型", "API 成本", "自动化工作流"]
keyword: "Gemini Helium"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "Gemini Helium 和五周前发布的 Gemini 4 Hydrogen 价格一样，为什么实际账单会更便宜？"
    a: "按官方公告与 Artificial Analysis 实测，两者的 API 标价确实完全相同：输入 1.50 美元/百万 token、输出 7.50 美元/百万 token（缓存输入享 95% 折扣，0.075 美元/百万 token）。但 Gemini Helium 思考更克制，在默认 high 思考档就能追平 Hydrogen 最高档（xhigh）的智能分数（AA Index v5.1 同为 50 分），输出 token 减少超过 40%，Artificial Analysis 实测单任务成本下降约 37%（2.28 美元对比 3.61 美元）。"
  - q: "普通免费用户现在能用上 Gemini Helium 吗？还是只有付费订阅或 API 才有？"
    a: "从 2026 年 12 月 18 日起，Gemini Helium 面向全球推送。开发者可在 Gemini API（模型 ID 为 gemini-helium）、Google AI Studio 和 Google Antigravity 中直接调用；Gemini 应用面向所有用户开放，并成为新版 Gemini Agent 的默认模型，免费用户在自动选模认为合适时即可调用；Google Search 的 AI Mode 则面向 Google AI Pro 和 Ultra 订阅用户开放。"
  - q: "API 新回归的 minimal 思考档适合直接替代所有高频任务吗？"
    a: "不适合无脑全量切换。minimal 档适合低延迟路由、固定格式抽取、简单分类等不需要模型凭记忆回答事实的高频节点。Artificial Analysis 在 AA-Omniscience 评测中发现，Helium 在 xhigh 档的幻觉率为 18%，但降到 low 档会升至 30%，降到 minimal 档更会飙升至 59%。涉及事实核查、法务、财税或对外文案的任务，不要只为省钱切到 minimal，至少配合外部检索（RAG）或保持 medium/high 档。"
  - q: "现在生产环境已经在用 gemini-4-hydrogen 或 Claude，应该怎么迁移？"
    a: "建议采用灰度测试而不是直接全局替换字符串。先挑 3 条你最常用的真实工作流（如长文档总结、n8n/Zapier 多步工单处理、代码修改），分别在 medium 和 high 档对比单次任务的实际消耗 token、耗时、幻觉与返工率；对于重度代码架构规划，可采用“旗舰模型规划 + Gemini Helium 并行子代理执行”的双模型分工，把高昂成本留给关键决策节点。"
---

2026 年 12 月 18 日，Google DeepMind 正式发布 **Gemini Helium**（API 模型 ID：`gemini-helium`），接棒仅仅五周前（11 月 12 日）推出的 [Gemini 4 Hydrogen](/posts/gemini-4-hydrogen-guide/)。

很多读者看到“又发新模型”的第一反应是审美疲劳：标价还是输入 **1.50 美元/百万 token**、输出 **7.50 美元/百万 token**，上下文还是 **100 万 token（1M）**，这不就是常规小修小补吗？

但核对完 Google DeepMind 官方模型卡和第三方评测机构 Artificial Analysis 的独立数据后，结论很明确：**这不是小补丁，而是面向高频自动化、并行子代理（subagents）和长文档处理的一次“结构性降本增效”**——同时它也藏着一个容易踩坑的短板（低思考档幻觉率飙升）。下面用实测数据和可执行步骤，把这次发布讲透。

## 一、发生了什么：5 周速迭代，瞄准高频与多步工作流

根据 Google DeepMind 高级副总裁、首席 AI 架构师 Koray Kavukcuoglu 发布的官方公告，Gemini Helium 于 2026 年 12 月 18 日起面向全球同步推送，覆盖范围涵盖开发者、企业与个人用户：

- **开发者入口**：Gemini API（模型 ID `gemini-helium`）、Google AI Studio、Google Antigravity。
- **企业与办公入口**：Gemini for business（API 与 Agent）、Google Antigravity，以及陆续面向合规商业订阅与 Pro/Ultra 用户推送的部分 Google Workspace 功能（可参考我们此前的 [Gemini 智能体进入 Workspace 实操解析](/posts/gemini-agent-workspace-minis-guide/)）。
- **个人用户入口**：Gemini 应用面向所有用户开放，并正式成为本周早些时候推出的新版 **Gemini Agent** 的默认底层模型（免费用户通过自动选模在合适场景下使用）；Google 搜索的 AI Mode 面向 Google AI Pro 与 Ultra 订阅用户开放。

规格与定价一览：

- **上下文窗口**：1M token（100 万 token），支持文本、图片、视频和语音输入，文本输出。
- **API 标价**：输入 1.50 美元/百万 token，输出 7.50 美元/百万 token；缓存输入享受 95% 折扣（0.075 美元/百万 token）。
- **思考力度（Effort Levels）**：共 5 档——`minimal`、`low`、`medium`、`high`（默认）、`xhigh`。其中 **`minimal` 档是 Google 听取开发者反馈后重新引入的超低延迟档位**，专门用于承接早年 Flash 系列模型的路由和高并发轻量任务。

## 二、为什么重要：核对官方与第三方硬数据

评判一个工作流模型值不值得换，只看单价容易被误导——真正决定月度账单的是**单任务总消耗（Cost per Task）**、**一次做对的概率**和**长上下文不丢细节的能力**。

下表汇总了 Google DeepMind 官方模型卡与 Artificial Analysis 独立评测（2026-12-18）的核心对比数据：

| 评测维度 | 基准项目 | Gemini Helium | Gemini 4 Hydrogen | GPT-6.1 Terra | Claude Sonnet 5.5 |
| --- | --- | --- | --- | --- | --- |
| 综合智能 | AA Index v5.1（xhigh） | **55** | 50 | 47 | 52 |
| 业务自动化 | Zapier AutomationBench v1.5 (Pass^5) | **52.0%** | 44.0% | 24.0% | 35.0% |
| 超长上下文 | GraphWalks (256k–1M, BFS F1) | **86.8%** | 58.5% | 76.0% | 77.9% |
| 知识工作 | Agents' Last Exam v1.1 (ALE Claw) | **74.3%** | 67.3% | 65.0% | 68.8% |
| 复杂推理 | HLE-Diamond | **64.7%** | 58.8% | 47.3% | 53.3% |
| 代理式编程 | SWE-sweep (mini-SWE) | **9.1%** | 5.3% | 6.2% | 6.1% |
| 终端工程 | Terminal-Bench 4.1 | 60.0% | 59.7% | 53.3% | **63.9%** |

在这张表之外，有四组数字对实际干活的人冲击最大：

1. **同样的单价，单任务便宜了三分之一以上**：Artificial Analysis 独立测试显示，Gemini Helium 在默认 `high` 档就拿到 AA Index v5.1 的 50 分，追平上一代 Hydrogen 最高档（`xhigh`）的水平，但输出 token 减少超过 40%，单任务成本下降约 **37%（2.28 美元对比 3.61 美元）**。开到 `xhigh` 档拿到 55 分时，它直接追平了 Claude Opus 5.5（max，55 分），而单任务成本只有后者的 **约 32%（3.80 美元对比 11.99 美元）**。
2. **多步业务自动化断层领先**：在 Zapier 更新的 AutomationBench v1.5（要求连续 5 次都跑通的严格指标 Pass^5）中，Helium 拿到 **52.0%**，不仅高出 Hydrogen 8 个百分点，更是明显拉开 Claude Sonnet 5.5（35.0%）和 GPT-6.1 Terra（24.0%）。同时在 Arena 的 Agent Arena Index 中，它中位耗时缩短 43%、中位单任务成本降 17%，用大约一半的成本（1.25 美元 vs 2.42 美元）达到更大竞品模型的表现。
3. **256k–1M 长上下文真正可用了**：Hydrogen 在 256k 到 1M 区间的 GraphWalks 只有 58.5%，一塞进几十万字资料就容易漏信息；Helium 一口气拉到 **86.8%（+28.3 个百分点）**，超过 Claude Sonnet 5.5 和 GPT-6.1 Terra。
4. **更守规矩、更抗提示词注入**：在 Google 内部真实编程测试中，Helium 重复读文件减少 **54%**，开发者取消或回滚它改动的比例下降 **40%**，擅自做未要求修改的次数砍半。而在 Gray Swan 的间接提示词注入基准（Indirect Prompt Injection Benchmark 2.0）上，15 轮攻击中只有 **1.3%** 得手（Hydrogen 为 3.7%，同级竞品在 3.1%–9.0%）。

## 三、先讲避坑：低思考档的幻觉率明显抬头

很多媒体只报喜不报忧，但 **Artificial Analysis 的独立评测暴露了一个必须提前防范的退步**：

在衡量知识准确度与编造倾向的 **AA-Omniscience** 测试中，上一代 Hydrogen 是业内幻觉率最低的模型之一（仅 8%）。而 Gemini Helium 在 `xhigh` 档虽然把准确度提高了 6 个百分点（56% vs 50%），代价是**幻觉率翻倍至 18%**。

更关键的是思考档位越低、幻觉率越高：

- **`xhigh` 档**：18%（依然显著低于 Claude Opus 5.5 max 的 50% 和 GPT-6.2 Sol max 的 55%）。
- **`low` 档**：升至 **30%**。
- **`minimal` 档**：飙升至 **59%**。

此外，在终端命令行工程测试（官方模型卡 Terminal-Bench 4.1）上，Claude Sonnet 5.5 的 **63.9%** 依然领先 Helium 的 **60.0%**。

**结论很清楚**：不要因为 `minimal` 档速度快、省钱，就把它塞进需要模型凭记忆回答事实的客服问答、合规审查或行业研究流程里。

## 四、对用 AI 干活的人意味着什么

不同角色能直接吃到的红利各不相同：

### 1. 运营、市场与咨询从业者：PPT 与报告排版迎来“性价比杀手”
Artificial Analysis 的 **AA-Briefcase** 专门评估代理式知识工作（PDF 报告、PPT 演示文稿等）。Helium 在 `xhigh` 档拿到 **1,753 Elo**（总榜第 4，比 Hydrogen 高 190 分，基本持平 GPT-6.3 Astra max 的 1,751），更在衡量视觉排版质量的 **Presentation Elo 上拿到 1,884 分排名全榜第一**（领先 GPT-6.3 Astra 82 分）。Google 官方演示也展示了它把旧作品集 PDF 转成可编辑 Google Slides 并按参考风格重构版式的能力。经常做汇报、方案和竞品报告的职场人，可以直接在 Gemini 应用或 Workspace 里把初稿排版交给它。

### 2. n8n / Make / Zapier 自动化搭建者：终于有了抗注入、稳执行的默认节点
自动化工作流最怕两件事：一是多步串行跑到第 4 步格式崩了，二是读外部邮件、网页、工单时被埋了恶意指令（间接提示词注入）。Helium 在 Zapier AutomationBench v1.5 的 52.0% 稳定性和 1.3% 的注入成功率，使它成为目前最适合放进 [AI 自动化成本控制](/posts/ai-automation-cost-control/) 与 [提示词注入防线](/posts/prompt-injection-defense-checklist/) 里的主力节点模型。

### 3. 独立开发者与小团队：双模型协作 + 40% 更少返工
在 Arena 的 Code Arena: WebDev 榜单中，Helium 涨了 56 分达到 1,755 分，是前十里最快的模型（Artificial Analysis 实测输出速度达 **251 tok/s**）。Google 内部测试还显示，`medium` 档编程预估成本降 20%–30%，`xhigh` 档轮次速度最高翻倍。更实用的打法是**分工**：让旗舰模型（如 Gemini Neon、Claude Opus 5.5 或 GPT-6.3 Astra）负责架构设计与疑难排查，把文件检索、单元测试、UI 迭代、并行 QA 巡检交给 Helium 子代理。

### 4. 中小企业主：一笔直观的月度 API 账单测算
假设一个 5 人运营/开发小团队每天跑 200 次多步自动化任务（每次任务平均消耗约 40,000 输入 token、4,000 输出 token，其中 70% 的系统提示词与知识库前缀命中缓存）：

- **按 Helium 标价与 95% 缓存折扣测算**：
  - 未缓存输入：12,000 token × 1.50 美元/百万 = 0.018 美元
  - 缓存输入：28,000 token × 0.075 美元/百万 = 0.0021 美元
  - 输出：4,000 token × 7.50 美元/百万 = 0.030 美元
  - **单次任务约 0.050 美元**，日均 200 次约 **10.02 美元/天**，月度（30 天）约 **300.6 美元**。
- 如果同任务放在需要更大输出量、且单任务成本高出约 3 倍的顶级旗舰模型上，月账单很容易突破 900–1,000 美元。仅靠“默认 `high` 档省下 40% 输出 token + 固定前缀走 95% 缓存折扣”，就能把常规业务流的月度 AI 支出压在可控红线内。

## 五、你现在可以怎么落地（4 步实操清单）

不要一上来就全量切换生产系统，按下面 4 步在本周内验证：

1. **零成本摸底（今天就能做，15 分钟）**：打开 Gemini 应用或 [Google AI Studio](https://aistudio.google.com/)，选 1 份你平时最头疼的真实材料（例如 50 页合同/研报 PDF，或一堆凌乱的会议纪要），让 Gemini Helium 提炼关键结论并转成可交付的报告/PPT 大纲，重点观察它是否漏掉中后段细节。
2. **三条真实工作流 A/B 压测（本周内）**：如果你已经在用 `gemini-4-hydrogen`、Sonnet 或 GPT 系列，抽出 3 个高频场景——**① 格式抽取/路由、② 多步工具调用（n8n/Zapier）、③ 代码局部修改**——切到 `gemini-helium` 跑 10 次样本，记录四项指标：**总耗时、计费输出 token、人工返工次数、事实错误数**。
3. **按节点分级设置思考档 + 打开缓存**：
   - 分类、路由、JSON 清洗（事实全在输入文本里）：试 `minimal` 或 `low`，追求低延迟；
   - 日常代码修改、文案改写、客服草稿：设 `medium`；
   - 多步 Agent、长文档分析、方案与 PPT 生成：保持默认 `high`；
   - 跨仓库查 Bug、复杂数据推演：按需开 `xhigh`。
   - 把不变的系统提示词、品牌规范、Schema 定义放到消息最前面，吃满 **95% 缓存输入折扣（0.075 美元/百万 token）**。
4. **给低思考档加“事实安全阀”**：凡是使用 `minimal` 或 `low` 档的节点，在提示词里明确要求“只基于上方提供的原文作答，原文未提及的一律输出 `UNKNOWN`，禁止自行补全”，并避免让低档位承担开放式事实问答，彻底避开 30%–59% 幻觉率陷阱。

---

## 信息来源

- Google 官方博客：[Introducing Gemini Helium — fast AI for high-volume workloads](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)（2026-12-18，Koray Kavukcuoglu）。核对发布日期、定位、默认思考档减少 40%+ 输出 token、内部编程成本与回滚率、Arena Agent Arena Index、Zapier AutomationBench v1.5、Gray Swan 间接提示词注入测试及全球推送范围。
- Google DeepMind 官方模型卡：[Gemini Helium Model Card](https://deepmind.google/models/model-cards/gemini-helium/)（2026-12）。核对 AA Index v5.1、SWE-sweep、Terminal-Bench 4.1、Agents' Last Exam v1.1、AutomationBench v1.5、GraphWalks（256k–1M）及 HLE-Diamond 的官方横向对比表格。
- Gemini API 官方文档：[Gemini Models](https://ai.google.dev/gemini-api/docs/models/gemini)。核对官方 API 模型标识符 `gemini-helium` 与 `gemini-4-hydrogen` 并存状态。
- Artificial Analysis 独立评测：[Google's new Gemini Helium matches Claude Opus 5.5 on the Intelligence Index at about a third of its Cost per Task](https://artificialanalysis.ai/articles/gemini-helium) 与 [Gemini Helium Model Page](https://artificialanalysis.ai/models/gemini-helium)（2026-12-18）。核对 AA Index v5.1 单任务成本对比（2.28 美元 vs 3.61 美元、3.80 美元 vs 11.99 美元）、95% 缓存折扣、251 tok/s 输出速度、AA-Briefcase Presentation Elo 1,884 第一名及 AA-Omniscience 各思考档幻觉率数据（18% / 30% / 59%）。
- 官方 X 公告：[Google DeepMind](https://x.com/GoogleDeepMind/status/2133963958016999919) 与 [Google AI](https://x.com/GoogleAI/status/2133964671229026316)（2026-12-18）。交叉核对发布时间与产品定位。

文中月度 API 账单测算采用假设的日均调用量、token 长度与缓存命中率，仅基于上述官方及 Artificial Analysis 公布的标价与缓存折扣做乘法运算，实际费用会随你的输入输出比例与思考档位配置而变化。
