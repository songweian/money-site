---
title: "Amazon Ergo 开放权重：先走 Bedrock，不要先买集群"
description: "2026年12月1日，Amazon 发布开放权重模型 Ergo。本文核对 1.1T/55B、Bedrock 全球跨境每百万 token 输入 1 美元、输出 3 美元，以及许可证和中国区不可用，并说明小团队应先试接口、何时不要自建。"
pubDate: 2026-12-02T06:30:00+08:00
topic: ai-tools
tags: ["Amazon", "Ergo", "开放权重", "AWS"]
keyword: "Amazon Ergo 开放权重"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "今天就能在 Bedrock 上调用，也能下载权重吗？"
    a: "能。Amazon 官方公告写明发布日是 2026 年 12 月 1 日，AWS What’s New 写 Ergo 已在 Amazon Bedrock 可用。模型 ID 是 amazon.ergo-1.0，跨境推断用 us.amazon.ergo-1.0 或 global.amazon.ergo-1.0。权重在 Hugging Face 的 Amazon-FMR/Ergo（MXFP4，模型卡写下载体积 626 GB），另有 Ergo-mxfp8（1.17 TB）和 Ergo-bf16（2.22 TB）。官方还写当天可在 Kiro 使用，并可用于 Claude Code、Codex 和 OpenCode。"
  - q: "小团队这周要不要买机器自建？"
    a: "先不要。MXFP4 检查点模型卡写下载体积 626 GB，这还不包含推理时的 KV 缓存。vLLM 2026-12-01 的 Day-0 验证配置包括单节点 8 卡 H200（MXFP4），以及 GB300、GB200、B300；MXFP8 另验证了两台 8 卡 H200。SGLang 的 Day-0 硬件名单是 NVIDIA Vera Rubin、GB300、B300、B200、2× NVIDIA DGX Station 和 AWS Trainium3。这些是官方或官方合作引擎当天公布的验证配置，不是消费级显卡或单卡就能按配方跑起来的承诺。没有这一档机器，先用 Bedrock 或现有编码工具测质量。"
  - q: "在中国能用 Amazon Ergo 吗？"
    a: "AWS What’s New 写明：Amazon Ergo is not available in China。Bedrock 模型卡还写：不支持 In-Region 推断，只提供美国地理跨境（us.amazon.ergo-1.0）和全球跨境（global.amazon.ergo-1.0）。本文 2026-12-02（北京时间）打开的区域表里，香港 ap-east-1 没有勾选；东京、新加坡、首尔、大阪、台北等区域勾了全球跨境。权重可以按许可证自行下载和部署，但自建的评估、安全和运行时保护要自己负责。下单或开通前，以控制台当前区域列表为准。"
  - q: "文中的 1 美元和 3 美元以后还准吗？对外卖接口要另签协议吗？"
    a: "单价不保证以后不变。文中数字来自 2026-12-02（北京时间）打开的 Amazon Ergo 产品页和定价页：全球跨境按需为每百万 token 输入 1.00 美元、输出 3.00 美元、缓存读取 0.03 美元、缓存写入（TTL 30 分钟）1.25 美元；美国跨境是 1.10、3.30、0.033、1.375 美元。Flex 和 Batch 在这两张表上与 Standard 同价。改预算前再打开定价页。许可证方面，先对照 Hugging Face 仓库的 LICENSE.md，本文不是法律意见。内部使用，以及把它作为自己产品功能的一部分（且不属于对外模型即服务），许可证写明第 3 条不适用。对外做模型即服务，且运营方及其关联方在任意连续 12 个月的合计总收入超过 2000 万美元，商用前要与 Amazon 另签书面协议。"
---

2026 年 12 月 1 日，Amazon Frontier Model Research（FMR）在 [官方公告](https://www.aboutamazon.com/amazon-ergo) 里发布了 Amazon Ergo：面向软件工程和智能体工作流的开放权重模型。同一天的 [AWS What’s New](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/) 写明，它已经在 Amazon Bedrock 上可用；[AWS 新闻博客](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) 把它写成 generally available。TechCrunch 同日 9:45 AM PST 的报道，以及 SGLang 的 Day-0 博客，都把它称为 Amazon / FMR 的首个开放权重模型。

对中小团队，值得动手的不是「又一个上万亿参数的名字」，而是四件已经能核对的事：Bedrock 上今天就能按官方单价试；权重大约 626 GB 起，自建要多卡数据中心级机器；许可证允许运行、修改、微调和再分发，但对外卖模型服务有一条 2000 万美元的门槛；官方写明 Amazon Ergo is not available in China。模型按任务分工的总原则，仍是 [按任务分工，不要整站换新](/posts/october-ai-model-roles/)。它也不是要立刻换掉你正在用的 [Kimi K3.1 Pro](/posts/kimi-k3-1-pro-open-weights-guide/) 或 [Hy4](/posts/hy4-open-weights-guide/)，先拿自己的材料比一次质量、速度和账单。

## 今天发布的是什么，哪些已经能用

官方公告的页眉写 Published: December 01, 2026，正文第一句是 Today we are introducing Amazon Ergo。AWS 官方账号 @awscloud 在 2026-12-01T19:51:51Z（北京时间 12 月 2 日 03:51）发帖介绍这款开放权重模型，并指向 Bedrock。这些时间都在本次核对范围里。

已经能核对的入口有这些：

- Bedrock 调用：模型 ID `amazon.ergo-1.0`，美国地理跨境档案 `us.amazon.ergo-1.0`，全球跨境档案 `global.amazon.ergo-1.0`。官方写不支持 In-Region 推断。
- 开放权重：[Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo)（MXFP4）、[Amazon-FMR/Ergo-mxfp8](https://huggingface.co/Amazon-FMR/Ergo-mxfp8)、[Amazon-FMR/Ergo-bf16](https://huggingface.co/Amazon-FMR/Ergo-bf16)。模型卡写 SGLang 和 vLLM 从第一天起支持。
- 编码工具：官方公告写 Works with Claude Code, Codex, OpenCode, and Kiro。re:Invent 新闻简报还写 will be available in Kiro today。
- 微调：官方写可在 Amazon SageMaker AI 上微调和托管。

不要把「权重已经公开」听成「笔记本插一张消费级显卡就能按官方配方跑起来」。也不要把 Turbo 模式当成已经标价的正式档：模型卡和 AWS 博客都写，Turbo 可达 2,200 输出 token/秒，目前是 limited preview，定价稍后公布。

## 模型卡上能核对的规格

下面主要来自 [Hugging Face 模型卡](https://huggingface.co/Amazon-FMR/Ergo)，本文没有改单位。层数和上下文的精确个数，补充自 vLLM、SGLang 的 Day-0 说明，并在表里标明出处。

| 字段 | 写法 | 出处 |
| --- | --- | --- |
| 开发者 | Amazon Frontier Model Research (FMR) | 模型卡 |
| 发布日 | December 1, 2026 | 模型卡 |
| 许可证 | Amazon Ergo Open-Weights License | 模型卡、LICENSE.md |
| 架构 | Mixture-of-experts transformer | 模型卡 |
| 专家 | 每层 256 个 routed（每个 token 激活 8 个）+ 1 个 shared | 模型卡 |
| 总参数 / 每 token 激活 | 1.1T / 55B | 模型卡。vLLM Day-0 博客把各部件加总写成 1,105.6B，引用时带着出处 |
| 层数 | 64 层：1 层稠密 + 63 层 MoE | vLLM、SGLang Day-0 博客 |
| 上下文窗口 | 模型卡写 1M tokens；SGLang 写成 1,048,576 | 两处不要收成一个写法 |
| 最大输出 | 模型卡写 128K tokens；SGLang 写成 131,072，并注明输出计入上下文 | 两处并列 |
| 知识截止日期 | June 2026 | 模型卡 |
| 精度与体积 | MXFP4 626 GB；MXFP8 1.17 TB；BF16 2.22 TB | 模型卡 |

1.1T 是参数库存。每个 token 激活 55B，并在 256 个 routed 专家里选 8 个，外加 1 个共享专家。账单和显存都不要按「每个 token 把 1.1 万亿参数全部算一遍」来报。

上下文以模型卡的 1M 和 SGLang 的 1,048,576 为一组，最大输出以 128K 和 131,072 为一组，不要自行四舍五入成同一个数。单次请求实际能带多少，还受你设置的输出长度和推理占用限制。Bedrock 产品页的 Chat Completions 示例写：`reasoning_effort` 可取 low、medium、high、xhigh、max，写成 `none` 会返回 400；`max_completion_tokens` 建议至少 8192，因为推理会占用其中一部分。

SGLang 的 Day-0 博客把 Ergo 写成 text-only MoE。官方公告和模型卡的规格表没有另列视觉编码器。本文不把它写成多模态看图模型。

推测解码有一份单独的草稿模型。SGLang 写 [Amazon-FMR/Ergo-dspark](https://huggingface.co/Amazon-FMR/Ergo-dspark) 是 5 层、下载体积 6.48 GB。这不是主模型，也不要把它当成可以单独当主力用的完整权重。

## 厂商自报的成绩，只用来决定要不要试

官方公告和模型卡用同一张表比较开放权重模型和若干闭源模型。表里标了 † 的，是独立运行的公开榜；未标注的是 Amazon 自己的复测。下面只摘几项和编程、代理工作更相关的数字，用来决定要不要拿自己的仓库试一次，不是本文复测，也不是你的通过率。

| 项目 | Ergo | 表中其他开放权重的对照 | 使用时怎么写 |
| --- | --- | --- | --- |
| DeepSWE pass@1 | 74.2 | Kimi K3.1 Pro 77.9（该行开放权重最高） | 不是「开放权重第一」。官方口语写它在所报告的七项编程基准上，于美国开放权重模型中排第一 |
| FrontierSWE v2 | 31.5 | Kimi K3.1 Pro 29.3；GLM 5.3 30.2† | 官方把 31.5 标成该行开放权重最高 |
| Terminal-Bench 4.0 pass@1 | 46.2 | Kimi K3.1 Pro 63.3（该行开放权重最高） | 不要把「美国开放权重第一」听成「所有开放权重里写代码都第一」 |
| Terminal-Bench Science 0.1 pass@1 | 21.3 | Kimi K3.1 Pro 35.7 | 科学/实验代理任务上差距更明显 |
| AutomationBench-AA | 70.0† | Kimi K3.1 Pro 73.3† | 两列都是独立公开榜 |
| FMR-Bench AI SWE pass@1 | 65.4 | Kimi K3.1 Pro 58.6；闭源对照里 Opus 5.5 为 85.3，GPT-6 Astra 为 80.8 | 这是 Amazon 内部留出集，官方写训练数据未包含这些题目 |

官方还写：在 AI SWE（FMR-Bench）上，Ergo 平均每项任务 14.3 分钟、1.41 美元，比 Kimi K3.1 Pro 的 21.7 分钟、1.58 美元快约 50%，成本约低 10%。AWS 博客补充：在同一套 holdback 评估上，相对 Opus 5.5，Ergo 完成任务快 3.5 倍、成本约为其十分之一。这些都是厂商自己的任务集和计费口径，不是你的仓库，也不能直接拿来做报价单。

可以据此做的判断很有限：值得用自己的两三个真实任务试一次质量和账单；不要在没试之前，把主力模型整站换成 Ergo；也不要因为「开放权重」四个字，就假设它已经超过 Kimi K3.1 Pro 或当前闭源旗舰。

## Bedrock 官方单价，以 2026-12-02 打开的定价页为准

本文在 2026-12-02（北京时间）打开 [Amazon Ergo 产品页](https://aws.amazon.com/products/ergo/) 和 [定价页](https://aws.amazon.com/products/ergo/pricing/)。价格以美元计，按每百万 token 计。官方写 Standard、Flex、Batch 三档在这两张表上单价相同。

| 推断选项 | 输入 | 输出 | 缓存读取 | 缓存写入（TTL 30 分钟） |
| --- | --- | --- | --- | --- |
| 全球跨境（Global CRIS） | 1.00 美元 | 3.00 美元 | 0.03 美元 | 1.25 美元 |
| 美国跨境（US CRIS） | 1.10 美元 | 3.30 美元 | 0.033 美元 | 1.375 美元 |

官方公告把 Bedrock 上的输出速度写成超过 400 token/秒，并写由 AWS Trainium3 提供服务。这是 Amazon 自己的服务速度，不是你自建时的速度。

隐私和责任要分开记。官方公告和模型卡写：在 Bedrock 上是 zero data retention，Amazon 不存储提示词和输出，也不用它们训练模型，并运行在 AWS Nitro System 上、zero operator access。What’s New 补了一句限定：subject to automated abuse detection。同一页还写，AWS 对包括 Ergo 在内、已经正式可用的 Amazon 模型在 Bedrock 上的输出，提供知识产权（IP）indemnity coverage。自建或微调之后的部署，官方写责任在用户自己，包括运行时数据和必要的防护。

## 按官方单价算的一笔试跑账

下面的 token 条数是示例假设，不是官方平均用量，只用来把定价页上的单价乘清楚。改预算前以控制台账单和当时定价页为准。

假设一次中等编程请求：输入 30,000 token，输出 8,000 token，不用缓存，走全球跨境按需价。

- 输入：30,000 ÷ 1,000,000 × 1.00 = 0.030 美元
- 输出：8,000 ÷ 1,000,000 × 3.00 = 0.024 美元
- 合计：0.054 美元

如果其中 20,000 token 输入命中缓存读取，其余 10,000 token 仍按普通输入计：

- 普通输入：10,000 ÷ 1,000,000 × 1.00 = 0.010 美元
- 缓存读取：20,000 ÷ 1,000,000 × 0.03 = 0.0006 美元
- 输出仍是 0.024 美元
- 合计：0.0346 美元

这只是单次请求。智能体连续改文件、跑测试、再读日志，输入会叠加，输出也会远超 8,000 token。官方在 AI SWE 上给出的 1.41 美元/任务，对应的是他们自己的任务集，体量通常比上面的假设大得多。做预算时，用自己最近一周的真实任务先跑 10 次，看 `usage` 里的输入、输出和缓存，再外推，不要直接用 0.054 美元乘以「一个月几百次」。

美国跨境档案要比全球跨境贵一成。如果合规要求数据只在美国四个区域之间路由，用 `us.amazon.ergo-1.0`，并按 1.10 / 3.30 美元来算，不要按 1 美元 / 3 美元报给财务。

## 这周怎么试：Bedrock、Kiro 和现有编码工具

先不要改全员默认模型。用这三步就够了。

第一，开通 Bedrock 并选定档案。有 AWS 账号的人，到 Amazon Bedrock 控制台生成长期 API key，按产品页示例调用 `global.amazon.ergo-1.0` 或 `us.amazon.ergo-1.0`。示例可用 OpenAI 兼容的 Responses / Chat Completions，也可用 `boto3` 的 Converse / Invoke。第一次请求就把 `reasoning_effort` 设成 medium 或更高，并把 `max_completion_tokens` 留到至少 8192，避免踩产品页写明的 400 错误。

第二，接到现有编码工具里，只换一条工作流。官方写 Ergo 可用于 Claude Code、Codex、OpenCode 和 Kiro。产品页指向「Use Amazon Ergo-1.0 with coding tools」。选你已经在用的那一个，指定模型 ID，不要同时改编辑器、规则和代码仓库。拿两个真实任务各跑一遍：一个是你熟悉的小改动，一个是最近卡住的多文件修复。记下是否一次改对、花了多少 token、要不要人接手。

第三，和现有主力做对照，而不是和新名字做想象中的对照。同样的两份材料，再跑一次你现在的主力模型，例如本站已经写过的 Kimi K3.1 Pro，或你正在用的闭源旗舰。只比较三件事：结果能不能合入、耗时、账单。官方基准里，Ergo 在部分公开编程榜上低于 Kimi K3.1 Pro，在 Amazon 自己的留出集上又高于它。哪一种更像你的工作，只能用你的材料回答。

如果这三步里质量或账单对不上，就停在试用，不要进入自建。

## 什么情况下先不要自建

权重已经能下，不等于这周该下。模型卡写 MXFP4 检查点下载体积 626 GB，MXFP8 为 1.17 TB，BF16 为 2.22 TB。这是下载和磁盘的量级，不包含推理时的 KV 缓存。上下文拉到接近 1,048,576 时，缓存还会再占一截。

自建只看官方或官方合作引擎当天写明的验证配置，不外推：

- vLLM 2026-12-01 的 Day-0 博客：验证配置包括 NVIDIA GB300、GB200、B300，以及单节点 8× H200（MXFP4）。MXFP8 另写验证了两台 8× H200。预构建镜像是 `vllm/vllm-openai:amazon-fmr-ergo`。
- SGLang 2026-12-01 的 Day-0 博客：硬件名单是 NVIDIA Vera Rubin、GB300、B300、B200、2× NVIDIA DGX Station，以及 AWS Trainium3。镜像是 `lmsysorg/sglang:ergo`。

这两份名单里都没有消费级显卡，也没有把「单卡就能跑」写成官方配方。没有现成的这一档机器，就用 Bedrock。就算以后要自建，也先用接口确认质量，再估算机器和电费；不要倒过来先下 626 GB 再发现任务质量不如现有模型。

微调同样先小范围。官方写可在 SageMaker AI 上微调。模型卡提醒：开放权重之后，微调或自建的评估和防护由用户负责。安全报告方面，模型卡写将另发 Ergo Frontier Model Safety Report，本文核对时这份报告还写的是 forthcoming，不要把它当成已经公开的测试结论。

## 许可证自检：内部使用和卖接口不是同一条

权重使用 [Amazon Ergo Open-Weights License](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)。官方公告概括：许可证免费，可以运行、微调、修改、再分发，并把它用进商业产品，前提是遵守可接受使用政策。细节以 LICENSE.md 为准，本文不是法律意见。

和中小团队最相关的是第 3 条。如果运营方及其关联方把该模型（含定制版本）作为 Model as a Service 提供给第三方，且任意连续 12 个月的合计总收入超过 2000 万美元（或等值其他货币），就要先与 Amazon 另签书面协议。许可证把 Model as a Service 写成：通过 API 或托管端点，让第三方控制输入和/或训练数据并接收输出。同一条写明，下列情况不适用：内部使用、研究，以及任何不属于模型即服务的商业活动；或者把模型作为自己产品功能的一部分，且该产品不属于模型即服务。

换言之：自己团队用、把模型嵌进自己的产品功能，和对外卖通用推理接口，不是同一条。收入有没有跨过 2000 万美元，要自己算，不要用「我们还是小公司」一句话带过。转售接口之前把 LICENSE 读完。

可接受使用政策的日期是 December 1, 2026。政策写 Licensee 有义务以安全、负责任的方式部署，并加适当护栏；Amazon Ergo is not intended for individuals under the age of 18。官方公告也提醒：作为能执行命令的编程代理，它也可能删除文件或暴露凭据。接到 Claude Code 或同类工具时，先在只读或有备份的分支上试，不要一上来对生产目录放开无人值守的写权限。

## 中国区和跨境推断不要混着记

AWS What’s New 有一句需要单独记下：Amazon Ergo is not available in China。

Bedrock 的区域表还要再拆一层。Ergo 不提供 In-Region；美国地理跨境只在美东、美西四个区域之间路由，官方写 keeping data in the US；全球跨境可以把请求路由到模型已启用的任何区域，包括欧盟和亚太。本文 2026-12-02（北京时间）打开的产品页区域表里：

- 东京、大阪、首尔、新加坡、悉尼、台北等亚太区域勾了全球跨境；
- 香港 `ap-east-1` 没有勾选；
- 阿联酋、沙特、巴林也没有勾选。

「中国区不可用」是官方句子，不要改写成「亚洲都不能用」，也不要改写成「有新加坡节点就等于中国区可用」。开通前打开控制台看当前区域，不要只看这篇文章里的表。

如果合规要求提示词不出美国，用 `us.amazon.ergo-1.0`，并接受美国跨境那一档单价。如果可以走全球跨境，再用 `global.amazon.ergo-1.0`。两者不要混用在同一套账单估算里。

## 常见问题

### 今天就能在 Bedrock 上调用，也能下载权重吗？

能。Amazon 官方公告写明发布日是 2026 年 12 月 1 日，AWS What’s New 写 Ergo 已在 Amazon Bedrock 可用。模型 ID 是 amazon.ergo-1.0，跨境推断用 us.amazon.ergo-1.0 或 global.amazon.ergo-1.0。权重在 Hugging Face 的 Amazon-FMR/Ergo（MXFP4，模型卡写下载体积 626 GB），另有 Ergo-mxfp8（1.17 TB）和 Ergo-bf16（2.22 TB）。官方还写当天可在 Kiro 使用，并可用于 Claude Code、Codex 和 OpenCode。

### 小团队这周要不要买机器自建？

先不要。MXFP4 检查点模型卡写下载体积 626 GB，这还不包含推理时的 KV 缓存。vLLM 2026-12-01 的 Day-0 验证配置包括单节点 8 卡 H200（MXFP4），以及 GB300、GB200、B300；MXFP8 另验证了两台 8 卡 H200。SGLang 的 Day-0 硬件名单是 NVIDIA Vera Rubin、GB300、B300、B200、2× NVIDIA DGX Station 和 AWS Trainium3。这些是官方或官方合作引擎当天公布的验证配置，不是消费级显卡或单卡就能按配方跑起来的承诺。没有这一档机器，先用 Bedrock 或现有编码工具测质量。

### 在中国能用 Amazon Ergo 吗？

AWS What’s New 写明：Amazon Ergo is not available in China。Bedrock 模型卡还写：不支持 In-Region 推断，只提供美国地理跨境（us.amazon.ergo-1.0）和全球跨境（global.amazon.ergo-1.0）。本文 2026-12-02（北京时间）打开的区域表里，香港 ap-east-1 没有勾选；东京、新加坡、首尔、大阪、台北等区域勾了全球跨境。权重可以按许可证自行下载和部署，但自建的评估、安全和运行时保护要自己负责。下单或开通前，以控制台当前区域列表为准。

### 文中的 1 美元和 3 美元以后还准吗？对外卖接口要另签协议吗？

单价不保证以后不变。文中数字来自 2026-12-02（北京时间）打开的 Amazon Ergo 产品页和定价页：全球跨境按需为每百万 token 输入 1.00 美元、输出 3.00 美元、缓存读取 0.03 美元、缓存写入（TTL 30 分钟）1.25 美元；美国跨境是 1.10、3.30、0.033、1.375 美元。Flex 和 Batch 在这两张表上与 Standard 同价。改预算前再打开定价页。许可证方面，先对照 Hugging Face 仓库的 LICENSE.md，本文不是法律意见。内部使用，以及把它作为自己产品功能的一部分（且不属于对外模型即服务），许可证写明第 3 条不适用。对外做模型即服务，且运营方及其关联方在任意连续 12 个月的合计总收入超过 2000 万美元，商用前要与 Amazon 另签书面协议。

## 信息来源

- Amazon 官方公告：[Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo)（Published: December 01, 2026；规格与自报基准、Bedrock 速度与单价、工具入口、许可证概括）
- AWS What’s New：[Amazon Ergo open weight foundation model is now available on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)（Posted on: Dec 1, 2026；正式可用、中国区不可用、跨境推断、zero data retention 的滥用检测限定、Bedrock IP indemnity）
- AWS 新闻博客：[AWS builds for more ambitious agents](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)（01 DEC 2026，Dr. Matt Wood；generally available、Turbo 预览与定价待公布、相对 Kimi K3.1 Pro 和 Opus 5.5 的 holdback 成本对照）
- Amazon Ergo 产品页：[Amazon Ergo](https://aws.amazon.com/products/ergo/)（本文 2026-12-02 北京时间打开；模型 ID、区域表、单价表、调用示例与 reasoning_effort 限制）
- Amazon Ergo 定价页：[Pricing](https://aws.amazon.com/products/ergo/pricing/)（本文 2026-12-02 北京时间打开；Standard / Flex / Batch 同价）
- Hugging Face 模型卡：[Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo)（1.1T/55B、1M/128K、知识截止日期、三套权重体积、安全说明）
- 仓库许可证：[LICENSE.md](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)（Amazon Ergo Open-Weights License；第 3 条 2000 万美元门槛；可接受使用政策日期为 December 1, 2026）
- vLLM：[Day 0 support for Amazon Ergo on vLLM](https://vllm.ai/blog/2026-12-01-amazon-ergo)（2026-12-01；1,105.6B 分项、验证硬件与镜像）
- SGLang：[SGLang and Miles Add Day-0 Support for Amazon Ergo](https://www.sglang.io/blog/amazon-ergo-day0-support)（2026-12-01；text-only、1,048,576 / 131,072、硬件名单、DSpark 6.48 GB）
- TechCrunch：[Amazon releases its first open-weight model, Ergo, to protect enterprise ‘exhaust’](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)（December 1, 2026，9:45 AM PST；Julie Bort）
- AWS re:Invent 新闻简报：[AWS re:Invent 2026: AI innovations, AWS news and launches](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)（Updated: December 01, 2026；Kiro today、Trainium3 服务速度）
- AWS 官方账号 @awscloud：[介绍 Ergo 的帖子](https://x.com/awscloud/status/2127853202699661765)（2026-12-01T19:51:51Z）
