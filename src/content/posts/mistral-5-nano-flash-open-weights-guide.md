---
title: "Mistral 5 Nano 与 Flash 开放权重：单卡 H100、100 万上下文，API 0.105 美元"
description: "2026年12月17日 Mistral AI 联合 NVIDIA 发布 Mistral 5 Nano（95.2B/6.7B 激活）与 Flash（422.1B/24.1B 激活）开放权重预览版，支持 1M 上下文。本文核对官方基准、API 成本、硬件门槛与 10 亿美元营收许可红线，给出本周可执行的选型与测试步骤。"
pubDate: 2026-12-18T06:30:00+08:00
topic: ai-tools
tags: ["Mistral", "Mistral 5", "NemoChonk", "开放权重", "API 成本"]
keyword: "Mistral 5 Nano Flash"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "Mistral 5 Nano 和 Flash 现在就能用吗？必须自己买显卡部署吗？"
    a: "现在就能用，不需要自己买显卡。Mistral 官方公告写明，两个预览版已经可以通过 Mistral 平台和 OpenRouter 直接按 API 调用，所有 Mistral Vibe 付费用户也可以直接使用。只有在需要内网私有化部署、数据严格不出境，或月调用量极大时，才需要去 Hugging Face 下载权重自托管。"
  - q: "普通消费级显卡能跑 Mistral 5 Nano 吗？"
    a: "按官方模型卡给出的硬件要求，Mistral 5 Nano Preview（95.2B 总参数、MXFP4 精度）需要 1 张 NVIDIA H100 或 H200（FP8），NVIDIA 官方推文也提到其中一个模型可在桌面级 NVIDIA DGX Spark 上运行；Mistral 5 Flash Preview（422.1B 总参数）需要 8×H100、4×H200、2×B200 或 2×B300。官方页面没有承诺消费级游戏显卡可以直接运行完整权重。"
  - q: "Mistral 5 的许可证是 Apache 2.0 吗？中小企业商用要不要另付授权费？"
    a: "不是 Apache 2.0。两个模型采用的是 Mistral 5 Ecosystem Open-Weight License（修改版 MIT 许可）。根据 Hugging Face 模型卡的 License 说明，商业和非商业使用、测试与评测均被允许，但以下两类必须与 Mistral 另签商业协议：一是经营 Model-as-a-Service（模型即服务）业务，二是年营收超过 10 亿美元（或等值其他货币）的组织。年营收低于 10 亿美元、且不是对外卖通用模型托管 API 的中小企业和独立开发者，原则上可直接免费使用，上线前建议核对仓库完整 LICENSE 原文。"
  - q: "Mistral 5 Flash 在写代码上已经全面超过 DeepSeek 了吗？"
    a: "并没有全面超过，要看具体评测项。在 Artificial Analysis Intelligence Index v5.0.2 中，Mistral 5 Flash 总分 40.4，与 DeepSeek V4.1 Flash 1214（40.6）基本打平，且在物理推理 CritPt v2 Hard（53.5 vs 42.0）、GDP.pdf（27 vs 22.8）和非幻觉率（54.9 vs 35.8）上更高；但在 AA Coding Agent Index v2.1 上，Flash 得分为 43.1，仍低于 DeepSeek V4.1 Flash 1214 的 49.0。反过来，在 Mistral 委托 Surge AI 做的第三方盲测中，Flash 对 DeepSeek-Flash-4.1-1214 的胜率为 64%。建议用自己的真实代码库对比一周，不要只看单张榜单。"
  - q: "现在就可以把线上核心业务全部切到 Mistral 5 吗？"
    a: "不建议一步全切。目前 Nano 和 Flash 都明确标注为 Public Preview（公开预览版），官方也表示后续还会继续改进，且推荐的 vLLM 推理分支仍在快速迭代。更稳妥的做法是先在非关键或有人工复核的批量任务上做 A/B 对照测试，跑通提示词、推理档位和稳定性后再逐步放量。"
---

2026 年 12 月 17 日，法国 AI 公司 Mistral AI 联合 NVIDIA 发布了 **Mistral 5 Nano Preview** 和 **Mistral 5 Flash Preview**（官方代号合称 **NemoChonks**）两款开放权重（open-weight）混合专家（MoE）模型。距离 Mistral 在 10 月发布 1 万亿参数的 Mistral Large 4 才过去大约十周，这次它没有继续把总参数堆得更大，而是把体量直接压下来——**Nano 总参数 95.2B（激活 6.7B），单张 H100/H200 就能部署；Flash 总参数 422.1B（激活 24.1B），综合智商分已经追平 552B 的 DeepSeek V4.1 Flash**。

对中小企业主、运营团队、独立开发者和每天拿 AI 跑工作流的职场人来说，这次发布最实在的变化不是又多了一个榜单名字，而是三件事同时落地：**100 万 token 上下文、最低每百万输入 0.105 美元的预览 API 价格，以及更低门槛的私有化部署选项**。下文按官方公告、文档、Hugging Face 模型卡和媒体报道交叉核对后的确认信息，把规格、成绩、短板、账本、许可红线和本周能直接照做的步骤一次讲透。

## 这次发布具体是什么

先看最核心的参数与定价表。以下数据全部核对自 Mistral 官方公告、Mistral 文档页与 Hugging Face 模型卡（截至 2026 年 12 月 17 日公开预览版）：

| 项目 | Mistral 5 Nano Preview | Mistral 5 Flash Preview |
| --- | --- | --- |
| 模型代号 | `NemoChonk-Nano-95B-A7B-Preview` | `NemoChonk-Flash-422B-A24B-Preview` |
| 总参数 / 激活参数 | 95.2B / 6.7B | 422.1B / 24.1B |
| 上下文窗口 / 最大输出 | 1M token / 256K token | 1M token / 256K token |
| 模态能力 | 文本 + 图像输入（1.6B 视觉编码器），文本输出 | 文本 + 图像输入（1.6B 视觉编码器），文本输出 |
| 推理强度档位 | `low` / `high`（默认）/ `max` | `low` / `high`（默认）/ `max` |
| 官方预览 API 价格（每百万 token） | 输入 $0.105 / 缓存输入 $0.0125 / 输出 $0.30 | 输入 $0.21 / 缓存输入 $0.025 / 输出 $0.60 |
| 官方标明自托管硬件 | 1×H100 或 1×H200（MXFP4 权重） | 8×H100、4×H200、2×B200 或 2×B300 |
| 许可证 | Mistral 5 Ecosystem Open-Weight License | Mistral 5 Ecosystem Open-Weight License |

几个值得单独注意的工程细节：

- **联合预训练背景**：两款模型均由 Mistral 与 NVIDIA 通过 Nemotron Coalition 在 NVIDIA DSX AI Factory Platform 上使用 Megatron 从零联合预训练，再由 Mistral 完成对齐与后训练。NVIDIA 官方 X 账号同日也确认了合作，并提到其中一款模型可以直接在桌面级设备 **NVIDIA DGX Spark** 上运行。
- **能力接口齐全**：根据 Mistral 官方文档，Nano 和 Flash 均原生支持 Chat Completions、Function Calling（函数调用）、Structured Outputs（结构化输出）、Agents & Conversations、Built-In Tools（Connectors）以及 Batching（批处理），不是只能聊天的裸模型。
- **可用入口**：API 已在 Mistral 官方平台和 OpenRouter 上线预览；所有 Mistral Vibe 付费用户可直接选用；开放权重已在 Hugging Face 公开下载（Mistral 还在 X 上顺手放了 BitTorrent 磁力链接）。

## 基准成绩拆解：强在哪，短板在哪

看模型发布最怕只看厂商挑出来的大字。把 Hugging Face 模型卡里公开的第三方 **Artificial Analysis** 评测表摊开来看，Mistral 5 的长板和短板其实非常清楚。

### 1. 综合与办公自动化：小体量打出高效率

在 **Artificial Analysis Intelligence Index v5.0.2**（Max 推理档）中：

- **Mistral 5 Flash Preview（422.1B / 24.1B 激活）**总分 **40.4**，与体量更大的 **DeepSeek V4.1 Flash 1214**（552B 总分 40.6）几乎持平，高于 **Amazon Ergo**（1.1T，38.0）和 **GLM-5.3**（744B，31.3）。在长文档与知识办公相关的 `AA-Briefcase v1.1`（58.7 vs DeepSeek 56.8）、`GDP.pdf`（27 vs 22.8）、理论物理推理 `CritPt v2 Hard`（53.5 vs 42.0），以及非幻觉指标 `AA-Omniscience v1.1 Non-hallucination`（54.9 vs DeepSeek 35.8）上，Flash 表现更稳。
- **Mistral 5 Nano Preview（95.2B / 6.7B 激活）**总分 **35.7**，明显高于多款更大或同级别开放权重模型：`Inkling 2 Small`（594B/17B 激活，30.7）、`Qwen3.8-Flash-Next`（125B/6B 激活，28.2）和 `Qwen4 35B A3B`（35B/3B 激活，24.7）。其中面向自动化工作流的 `AutomationBench-AA` 拿到 **70.2**，接近 Flash 的 71.4；非幻觉率高达 **82.4**。

### 2. 防御性安全表现突出，但百科记忆偏弱

在初版 **Artificial Analysis Cyber Index v1**（从源码出发做漏洞定位与修补、扫描器告警分诊和内存安全缺陷复现）中：

- **Mistral 5 Flash** 总分 **65.0**（DeepSeek V4.1 Flash 1017 为 56.8，GLM-5.3 为 36.4）；
- **Mistral 5 Nano** 总分 **64.4**（GLM-5.3-Flash 为 49.9），几乎以不到四分之一的总参数追平了 Flash。如果你在做安全审计辅助、代码扫描告警归类或漏洞修补建议，Nano 的性价比会非常亮眼。

但也要看清另一面：在 `AA-Omniscience v1.1 Accuracy`（知识准确覆盖率）上，Nano 只有 **19.7**（Flash 为 36.7）。结合它高达 82.4 的非幻觉率来看，Nano 的性格偏向**“不确定的事实宁可拒答也不瞎编”**——这在带外挂知识库（RAG）、读长合同/PDF 或按规则处理数据时反而是优点，但如果你指望它不联网、不给资料就当“全能百科”，它会明显不如大模型。

### 3. 写代码与 Agent：比自家上代跃升，但未全面反超 DeepSeek

- **第三方评测（AA Coding Agent Index v2.1）**：Mistral 5 Flash 在 Mistral Vibe 框架下总分 **43.1**（Terminal-Bench 4.1 得 47.0、SWE-Atlas-QnA-AA 得 57.5、FrontierCode 2.0 得 24.7），高于 GLM-5.3（40.1），但**仍落后于 DeepSeek V4.1 Flash 1214 的 49.0**（Terminal-Bench 4.1 得 54.0、SWE-Atlas 得 63.4）。Nano 在同一榜单得分为 **31.1**。
- **厂商自报与盲测**：Mistral 公告称，在自家 monorepo 抽出的 200 个真实已合并 PR 测试中，Flash 解决率从 10 月 Mistral Large 4 的 60% 提升到 **77%**，Nano 也超过 Large 4 且速度快 15 倍以上；在委托 Surge AI 进行的 Agentic Coding 人工盲测中，Flash 对 Kimi K3.1 胜率 **68%**、对 DeepSeek-Flash-4.1-1214 胜率 **64%**。

两份数据放在一起看最客观：**Mistral 5 在前端生成、办公文档/表格处理、长上下文和防御安全上已经站进开放权重第一梯队，纯终端硬核编码则与 DeepSeek V4.1 Flash 各有胜负，不存在谁“秒杀”谁**。

## 对正在用 AI 干活的人，这次发布意味着什么

跳出参数竞赛，对日常拿 AI 提效的团队来说，真正的改变落在三个场景里：

1. **高频工作流有了新的“默认主力候选”**：很多 n8n、Make 或自建脚本里的任务——比如批量整理客户工单、清洗表格、拆解几十页 PDF 标书/财报、结构化提取字段——以前往往在“便宜小模型不听话”和“旗舰模型太贵太慢”之间两头受气。Nano 只有 6.7B 激活参数却给到 1M 上下文、70.2 的 AutomationBench 分数和 $0.105/$0.30 的预览单价，正好卡在高频批量工作流的甜点区。
2. **“固定前缀 + 1M 上下文 + 低缓存价”直接压低长文档成本**：Nano 的缓存输入单价低至 **$0.0125 / 百万 token**，Flash 为 **$0.025 / 百万 token**（均为普通输入的约 1/8.4）。只要你的工作流会把长系统提示词、品牌规范、产品手册或代码库摘要放在前缀里反复复用，成本还能再砍一大截。
3. **数据不出境的私有化门槛大幅下降**：过去想在自己机房跑接近前沿水准的开放权重模型，动辄要 8 卡 H200 起步；现在 Nano 标明单卡 H100/H200 即可部署，对有数据合规要求的中型企业、律所、财务或研发团队来说，硬件和运维账本终于算得过来了。

## 算两笔实在账：API 多少钱，什么时候才该自托管

以下按 Mistral 2026 年 12 月 17 日公布的 Preview 官方单价做透明示例计算（任务量和 token 数为典型假设，方便你代入自己团队的数据）：

### 账本一：日常批量运营 / 文档 / 客服工作流（直接调 API）

假设一个运营或支持团队**每天处理 1,000 条任务**，每条包含：2,000 token 可复用的系统提示词与规则手册（命中缓存）+ 1,000 token 新输入内容 + 800 token 输出（每月按 30 天算）：

- **用 Mistral 5 Nano**：
  - 每日新输入：1M × $0.105 = $0.105
  - 每日缓存输入：2M × $0.0125 = $0.025
  - 每日输出：0.8M × $0.30 = $0.24
  - **日均合计 $0.37，月均约 $11.1**（约合人民币 80 元级别，具体随汇率波动）。
- **用 Mistral 5 Flash**：
  - 每日新输入：1M × $0.21 = $0.21
  - 每日缓存输入：2M × $0.025 = $0.05
  - 每日输出：0.8M × $0.60 = $0.48
  - **日均合计 $0.74，月均约 $22.2**。

### 账本二：什么情况才考虑单卡自托管？

不要看到“单卡 H100 能跑”就急着租卡。按主流云厂商单张 H100 每小时数美元的按需租金估算，7×24 小时开机一个月的显卡成本轻松在数千美元以上，还要加上运维与推理框架维护成本。拿上面每月 $11.1 的 API 账单对比就很直观：**除非你的月调用量达到数亿乃至数十亿 token，或者客户合同/监管明确要求数据物理隔离、绝不经过外部 API，否则优先直接调用 API 划算得多**。

## 上线前必查：许可证不是 Apache 2.0

这是最容易被二手转发带偏的地方。很多人看到“open-weight”和“modified MIT”就默认完全无限制商用，但 Hugging Face 模型卡里的 **License** 明确写了两道红线：

1. **禁止未经授权经营 Model-as-a-Service（MaaS）**：如果你打算托管权重、对外卖通用模型 API 给第三方，必须先与 Mistral 另签商业协议。
2. **年营收超过 10 亿美元的组织需另签协议**：只要所在组织年营收超过 10 亿美元（或等值其他货币），哪怕只是内部使用，也需要另行签署商业许可。

对绝大多数年营收远低于 10 亿美元的中小企业、独立开发者和个人来说，把模型用于内部提效或嵌入自己具体业务功能中，属于免费商用与测试范围；但如果你的产品形态接近“转卖通用大模型接口”，或者你是大企业采购，上线前务必让法务核对仓库里的完整 LICENSE 原文（本文不构成法律意见）。

## 本周就能执行的 3 步实操清单

如果你不想只是看完新闻就划走，这周可以花 1 小时按下面三步测完，直接决定要不要放进你的工具链：

### 第 1 步：拿 20 条真实历史任务做对照，不要只聊两句

不要用“写首诗”或“9.11 和 9.8 哪个大”来测。直接从你过去两周的真实业务里抽 20 条样本（例如 10 条长文档/表格整理 + 5 条带工具调用的自动化节点 + 5 条代码修改/审查），通过 **OpenRouter** 或 **Mistral 平台** 同时跑一遍你现在用的模型、`Mistral 5 Nano` 和 `Mistral 5 Flash`，记录三项指标：**一次通过率、平均耗时、单条 token 费用**。

### 第 2 步：按官方建议配采样参数与推理档位

Mistral 5 对采样参数和推理档位有明确推荐，直接照配可以少踩格式错乱或过度思考的坑：

- **采样参数**：官方建议 `temperature=1.0`、`top_p=1.0`、`min_p=0.005`（部分兼容接口如 vLLM 需通过 `extra_body` 传 `min_p`）。
- **按请求显式传 `reasoning_effort`**：
  - 分类、字段提取、客服初筛、简单摘要 → 设为 `low`（速度最快、省输出 token）；
  - 常规写作、长 PDF 汇总、日常工具调用 → 设为 `high`（默认）；
  - 复杂代码重构、多步 Agent 规划、安全漏洞排查 → 设为 `max`。
- **结构化输出与缓存**：把不变的角色设定、JSON Schema 和业务规则放进系统消息最前面，尽量触发前缀缓存，并给 1–2 个标准 few-shot 示例。

### 第 3 步：如果要自托管，认准官方 vLLM 分支并先做灰度

需要内网部署的团队，不要直接用旧版通用推理镜像硬拉权重。官方推荐通过 Mistral 维护的 vLLM 分支（`github.com/mistral/Mistral5-NemoChonk-Preview`）启动服务，它自带权重自动量化检测、3-token MTP 投机解码，以及 Mistral 专用的 `--reasoning-parser mistral` 和 `--tool-call-parser mistral` 解析器。同时牢记：当前两者仍是 **Public Preview**，涉及发邮件、改数据库、提交生产代码等高风险 Agent 动作时，务必保留人工确认环节。

## 常见问题

### Mistral 5 Nano 和 Flash 现在就能用吗？必须自己买显卡部署吗？

现在就能用，不需要自己买显卡。Mistral 官方公告写明，两个预览版已经可以通过 Mistral 平台和 OpenRouter 直接按 API 调用，所有 Mistral Vibe 付费用户也可以直接使用。只有在需要内网私有化部署、数据严格不出境，或月调用量极大时，才需要去 Hugging Face 下载权重自托管。

### 普通消费级显卡能跑 Mistral 5 Nano 吗？

按官方模型卡给出的硬件要求，Mistral 5 Nano Preview（95.2B 总参数、MXFP4 精度）需要 1 张 NVIDIA H100 或 H200（FP8），NVIDIA 官方推文也提到其中一个模型可在桌面级 NVIDIA DGX Spark 上运行；Mistral 5 Flash Preview（422.1B 总参数）需要 8×H100、4×H200、2×B200 或 2×B300。官方页面没有承诺消费级游戏显卡可以直接运行完整权重。

### Mistral 5 的许可证是 Apache 2.0 吗？中小企业商用要不要另付授权费？

不是 Apache 2.0。两个模型采用的是 Mistral 5 Ecosystem Open-Weight License（修改版 MIT 许可）。根据 Hugging Face 模型卡的 License 说明，商业和非商业使用、测试与评测均被允许，但以下两类必须与 Mistral 另签商业协议：一是经营 Model-as-a-Service（模型即服务）业务，二是年营收超过 10 亿美元（或等值其他货币）的组织。年营收低于 10 亿美元、且不是对外卖通用模型托管 API 的中小企业和独立开发者，原则上可直接免费使用，上线前建议核对仓库完整 LICENSE 原文。

### Mistral 5 Flash 在写代码上已经全面超过 DeepSeek 了吗？

并没有全面超过，要看具体评测项。在 Artificial Analysis Intelligence Index v5.0.2 中，Mistral 5 Flash 总分 40.4，与 DeepSeek V4.1 Flash 1214（40.6）基本打平，且在物理推理 CritPt v2 Hard（53.5 vs 42.0）、GDP.pdf（27 vs 22.8）和非幻觉率（54.9 vs 35.8）上更高；但在 AA Coding Agent Index v2.1 上，Flash 得分为 43.1，仍低于 DeepSeek V4.1 Flash 1214 的 49.0。反过来，在 Mistral 委托 Surge AI 做的第三方盲测中，Flash 对 DeepSeek-Flash-4.1-1214 的胜率为 64%。建议用自己的真实代码库对比一周，不要只看单张榜单。

### 现在就可以把线上核心业务全部切到 Mistral 5 吗？

不建议一步全切。目前 Nano 和 Flash 都明确标注为 Public Preview（公开预览版），官方也表示后续还会继续改进，且推荐的 vLLM 推理分支仍在快速迭代。更稳妥的做法是先在非关键或有人工复核的批量任务上做 A/B 对照测试，跑通提示词、推理档位和稳定性后再逐步放量。

## 信息来源

- Mistral AI 官方公告：[Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/)（2026-12-17）。核对发布时间、与 NVIDIA 合作背景、API 预览价格、Mistral Vibe 与 OpenRouter 入口、200 个 monorepo PR 内部测试与 Surge AI 盲测胜率。
- Mistral 官方文档：[Mistral 5 Nano](https://docs.mistral.ai/models/mistral-5-nano) 与 [Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash)。核对 95.2B/6.7B 与 422.1B/24.1B 参数、1M 上下文、256K 最大输出、1.6B 视觉编码器及支持的功能列表。
- Hugging Face 官方模型卡：[mistralai/NemoChonk-Nano-95B-A7B-Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) 与 [mistralai/NemoChonk-Flash-422B-A24B-Preview](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)。核对硬件要求、采样参数、三档 reasoning_effort、Artificial Analysis 各项评测表格、vLLM 推理分支及 Mistral 5 Ecosystem Open-Weight License 条款摘要。
- 官方 X 公告：[Mistral AI](https://x.com/MistralAI/status/2133629913743663493) 与 [NVIDIA](https://x.com/nvidia/status/2133634176046014569)（2026-12-17）。核对 Nemotron 4 基础合作与桌面级 NVIDIA DGX Spark 运行说明。
- TechCrunch 报道：[Mistral takes aim at China’s open AI dominance with two new models](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)（2026-12-17）。交叉核对模型定位、硬件部署表述及 Mistral 科学副总裁 Pierre Stock 的采访说明。

文中 API 成本测算采用假设的日均调用量与 token 长度，仅使用上述官方预览单价做乘法运算，实际费用随你的输入输出比例与后续正式版调价而变化。
