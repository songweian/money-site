---
title: "MedGemma 2 权重今天能下：两档可跑，但不是医疗器械"
description: "2026年12月3日 Google 发布 MedGemma 2。本文核对 26B MoE 与 E4B 两档、官方约 58GB/18GB/4–5GB 内存口径，以及它不是医疗器械。"
pubDate: 2026-12-04T07:00:00+08:00
topic: ai-tools
tags: ["AI 模型", "Google", "MedGemma", "开源权重"]
keyword: "MedGemma 2 开源"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "今天能下载哪几套 MedGemma 2 权重？"
    a: "官方放出的是两套指令微调权重：Hugging Face 上的 google/medgemma-2-26B-A4B-it（26B MoE，又称 A4B）和 google/medgemma-2-E4B-it（E4B，模型卡也称 4B）。另外还有 litert-community/medgemma-2-e4b-it-litert-lm 的混合精度 4-bit 端侧包。仓库是门禁的，下载前要接受 Health AI Developer Foundations 使用条款。MedGemma 1 和 1.5 仍可在 google/medgemma-release 收藏里找到，不是今天这三套。"
  - q: "MedGemma 2 是医疗器械吗？能用来看病或开方吗？"
    a: "不能。Google 官方账号写明，它是供本地护理场景适配和验证的开放起点，不是医疗器械。Google Research 博客和模型卡都写：未经针对你场景的验证、适配或有意义的修改，不要拿它直接使用；输出不得直接用于临床诊断、患者管理、治疗建议、临床计算，或其他直接临床实践，也包括精神与行为健康。输出一律视为初步结果，需要独立核查。"
  - q: "本地要什么硬件？笔记本能按官方配方跑起来吗？"
    a: "不要按普通笔记本去准备 26B 的官方配方。Google Research 博客的选型表写：26B MoE 在 16-bit（bfloat16）下推理内存约 58GB，目标是单张 80GB 及以上 GPU，例如 NVIDIA RTX PRO 6000、H100 或 A100。E4B 的 16-bit 推理内存约 18GB，可在单张 24GB GPU（如 L4、RTX 4090）或 24GB 及以上的 MacBook Pro 上跑。E4B 的 .litertlm 混合精度包推理内存约 4–5GB，面向 12GB 及以上的手机、平板和桌面设备。社区量化版要单独验证，不能当成官方 BF16 配方。"
  - q: "许可证是 Apache 吗？"
    a: "模型权重不是。使用受 Health AI Developer Foundations 使用条款和禁止用途政策约束，下载前要在模型页上接受条款。HAI-DEF Cookbook 的示例代码按 Apache 2.0 授权，那只覆盖食谱源码，不等于权重也是 Apache。条款里还有再分发、不得让监管机构把 Google 视为医疗器械制造商等限制，转售或上线前要自己读原文。"
  - q: "官方公布的分数能当我的准确率吗？"
    a: "不能。研究博客里的提升幅度是相对 Gemma 4 的官方自测，部分评测还用了轻量框架。模型卡上的绝对分数有的来自公开集，有的来自内部集，评估以英文提示为主。模型卡也写明：MedGemma 2 4B 在若干影像分类项上低于 MedGemma 1.5 4B，不能理解成所有任务都比上一版更好。这些数字都不是你的准确率，也不是临床认证。"
---

2026 年 12 月 3 日，Google 发布了 MedGemma 2：面向健康 AI 开发者的开放权重模型，基于 Gemma 4，提供 26B MoE 和 E4B 两档，并加入原生的医学工具调用和引用依据。 [Google 官方博客](https://blog.google/innovation-and-ai/technology/health/medgemma-2/) 的发表时间是 2026-12-03T17:00:00+00:00（北京时间 12 月 4 日 01:00），同步的技术说明在 [Google Research 博客](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)，开发者文档写 Last updated 2026-12-03 UTC。Sundar Pichai、@GoogleDeepMind 和 @Google 也在同一时段发了帖。

对中小团队，值得动手的不是「又一个医疗大模型开源了」，而是五件已经能核对的事：今天能下哪几套、两档各自要多大的机器、官方分数该怎么读、许可证不是 Apache、以及它明确不是医疗器械。模型仍按任务分工，沿用 [按任务分工，不要整站换新](/posts/october-ai-model-roles/)。它也不是 [LingSante-3.1](/posts/lingsante-3-1-open-weights-guide/) 的替代品，两边的许可证、硬件和「研究用途」边界都不一样，不要并成同一个「开源医疗模型」。

## 今天发布的是什么，哪些已经能用

Google 博客的标题是 Introducing MedGemma 2: our most advanced open model for healthcare。Research 博客写的是 general availability，并把它称为 most capable open model for health AI developers。开发者文档把它放在 Health AI Developer Foundations（HAI-DEF）里。这些是同一天的官方口径，不是第三方传闻。

已经能核对的入口有这些：

- Hugging Face 指令微调权重：[google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it)（26B MoE，模型卡也称 A4B）、[google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it)（E4B，模型卡也称 4B）。两个仓库都是门禁，下载前要接受 HAI-DEF 使用条款。
- 端侧包：[litert-community/medgemma-2-e4b-it-litert-lm](https://huggingface.co/litert-community/medgemma-2-e4b-it-litert-lm)，这是 E4B 的混合精度 4-bit 构建，配合 LiteRT-LM。入门页给出的仓库名和本地命令是 `litert-community/medgemma-2-e4b-it-litert-lm`。
- 本地与生态：官方写可用 Hugging Face Transformers、vLLM，以及 Ollama、Unsloth、llama.cpp、MLX 等。Pichai 的帖子点名了 Hugging Face、LiteRT-LM、Ollama 和 Google Cloud Gemini platform。
- 云上：Google Cloud 客户可在 Gemini 平台的 Model Garden 里评估、微调和验证，并可放在自己的 Virtual Private Cloud（VPC）里。入门页写，在线预测和批量任务的服务级别协议与定价模型不同，以平台当天说明为准。本文不编一个单价。

不要把「权重已经公开」听成「打开聊天窗口就能给病人下结论」。也不要把以前的 MedGemma 使用案例，直接写成 MedGemma 2 已经在那些医院里上线。Google 博客里提到的 Jacaranda Health（坦桑尼亚）和印度新德里全印医学科学研究所（AIIMS），写的是已经在使用 MedGemma 及其他开放模型，没有写成 MedGemma 2 的上线清单。

MedGemma 1 和 MedGemma 1.5 仍然可在 [MedGemma Release 收藏](https://huggingface.co/collections/google/medgemma-release) 和 Model Garden 里找到；MedGemma 2 的三套在 [MedGemma 2 收藏](https://huggingface.co/collections/google/medgemma-2)。1.5 基于 Gemma 3，主打更高维医学影像等能力；模型卡还写，若应用只做医学图像分类、检索、不涉及文本生成，建议继续看 MedSigLIP 图像编码器。今天新发布的是 MedGemma 2，不要把旧版本的模型卡当成这一版的功能清单。

## 两档怎么选，机器要多大

官方材料里，同一档会同时出现几种叫法，引用时带着出处，不要收成一个数。

26B 这一档，Google 博客和研究博客写成 26-billion-parameter Mixture-of-Experts，推理时每个 token 激活 4B 参数。Hugging Face 模型卡的规格表则写：Total Parameters 为 25.2B，有效/激活参数为 3.8B active，专家数是 8 active / 128 total and 1 shared，并标注 ‡ Based on Gemma 4。仓库名里的 A4B 指的是这套 MoE 设计。

E4B 这一档，研究博客写成 Effective 4-billion-parameter model（E4B）。模型卡写成 MedGemma 2 4B (E4B)，规格表写 Total Parameters 为约 8B including per-layer embeddings，Effective / Active Parameters 为 4.5B effective，同样标注来自 Gemma 4。不要把「E4B」「4B」和「总参数约 8B」说成互相否定，它们出现在同一张官方模型卡里。

上下文窗口也要分开记。模型卡引言写：E4B 支持最多 128K tokens，26B MoE 支持最多 256K tokens。同一张规格表的 Context Length 一行则写：Supports long context, validated at 128K tokens for both sizes。能力介绍里也写，纵向电子病历理解在 128K-token 上下文窗口上做过验证。对外沟通时，把「最多 256K」和「双方都在 128K 上验证过」一起保留，不要只留一个数。

输入输出也不一样。模型卡写：两档都是文本输出；E4B 接受文本、视觉（图像、容积、视频）和音频；26B MoE 接受文本和视觉，没有原生音频。开发者文档补充，临床音频在 E4B 上是原生支持，另一档需搭配 MedASR。模型卡还写，4B 只处理开发者提供的音频，不包含现场录音、麦克风流式采集或环境监听。

硬件只采用官方选型表，不另推算显存。Google Research 博客的表是这样写的（推理内存带约数）：

| 规格 | 推理内存 | 官方给出的目标硬件 | 官方建议优先考虑的用途 |
| --- | --- | --- | --- |
| 26B MoE，16-bit（bfloat16），每个 token 激活 4B | 约 58GB | 医院服务器、公有/私有云、本地计算；例如单张 80GB 及以上 GPU（A100 80GB、H100，开发者文档还写了 RTX PRO 6000） | 多步临床推理和工具调用，高吞吐的多用户或批量服务 |
| E4B，16-bit（bfloat16） | 约 18GB | 单张 24GB 及以上 GPU（如 L4、RTX 4090），或 PC / 24GB 及以上的 MacBook Pro | 无量化损失的 E4B 质量，全精度微调和评估，作为 4-bit 构建的参照 |
| E4B，4/8-bit 混合精度（.litertlm） | 约 4–5GB | Android 和 iOS 手机、平板，以及 macOS / Windows / Linux 桌面，可走 CPU、GPU 和 Pixel TPU；入门页写面向 12GB 及以上设备，例如 Pixel 11 Pro 或 Samsung Galaxy S26 | 离线移动和桌面应用的探索与测试，本地命令行或 API 服务原型，或把微调后的模型导出为 .litertlm |

没有 80GB 级显卡，就不要把 26B 的官方 16-bit 配方改成笔记本再去对官方速度。没有 24GB 显卡或 24GB 内存的 MacBook Pro，也不要默认 E4B 的 16-bit 权重能在普通办公本上按官方口径跑起来。社区转换的 GGUF 或其他量化包，模型卡要求单独验证，表现可以和原来的 BF16 权重不同。

Google Cloud 上的 Model Garden 是另一条路，适合已经能在自己的 VPC 里做评估的团队。入门页明确把在线预测和批量任务的定价、SLA 指向 Gemini 平台当天的说明，本文看不到可引用的公开单价，就不写。额度和数据用途怎么问，见 [挑免费额度](/posts/free-ai-tool-limits/)。

## 它能做的，和明确不能做的

相对 MedGemma 1 和 1.5 的「简单问答」，官方把 MedGemma 2 的重点放在可接工具的工作流。研究博客和开发者文档举了三类能力，都附了官方评测口径：

- 查阅患者记录：生成 SQL 和 FHIR 查询，在纵向病史里检索和推理。评测用了 MedAgentBench 和 AgentEHR。
- 为临床评分和公式生成代码：写出可在隔离沙箱里运行的 Python，由开发者验证后再用。评测用了 MedCalc-Bench 的 MedCalc-Bench-Verified 子集。
- 把回答锚定在提供的资料上：例如机构指南或生物医学文献，并引用段落，方便临床人员对照原文。这项有一项内部的 grounded clinical QA 评测。

这些能力说的是「开发者可以在自己的环境里接工具」，不是模型已经替你连上了某家医院的系统。模型卡写得很清楚：MedGemma 只提供开放权重；工具调用和它生成的代码，要在权限受控、经过沙箱的环境里验证和执行，开发者对所连接的工具、接口和数据源的验证、安全、执行和正确性单独负责。搜索结果和工具返回也可能有错，也可能夹带恶意指令，防护思路见 [提示注入防护清单](/posts/prompt-injection-defense-checklist/)。预约、开方、付款、对外发送，不要放进第一周的试验。

「不是医疗器械」不是附带一句免责声明，而是官方反复写明的产品边界。@Google 在 2026-12-03T17:14:00Z 的跟帖写：MedGemma 2 is an open starting point to adapt and validate for local care settings (it's not a medical device)。开发者文档写：While its baseline performance is strong compared to similar models, MedGemma isn't clinical-grade and requires further adaptation。Research 博客的 Disclaimer 和模型卡的 Intended Usage 一致：HAI-DEF 模型（包括 MedGemma）是开发下游医疗应用的起点，不应在未做适当验证、适配或有意义修改的情况下直接使用；输出不得直接用于临床诊断、患者管理决策、治疗建议、临床计算，或其他直接临床实践，也包括精神与行为健康；性能基准只说明基线能力，并不意味着它在任一医疗应用中是安全的；所有输出都应视为初步结果，需要独立核查、临床对照，以及既有的研发方法。

Google 博客写，过去约 18 个月里，开发者下载 MedGemma 超过 1000 万次，并做出了 1000 多个专门的衍生模型，基础研究近期发表在 Nature Medicine。Research 博客补充：超过 6 万名独立用户，衍生模型 1000 多个，被 2000 多篇文献引用。这些数字说的是 MedGemma 这一系列已有的采用情况，不是 MedGemma 2 当天的下载量，也不是临床有效性证明。

## 官方分数怎么读，不要当成你的准确率

研究博客给出的是相对 Gemma 4 的官方自测，并注明部分工作流使用了轻量框架（lightweight harness）：

- MedAgentBench（虚拟 FHIR 病历里的多步检索、计算和下单）：相对准确率，26B MoE 高 6%，E4B 高 9%。
- AgentEHR（基于 SQL 的病历基准）：F1，26B MoE 相对提高 31%；E4B 达到 Gemma 4 对应档的 2.5 倍以上。
- MedCalc-Bench-Verified：相对准确率，26B MoE 高 10%，E4B 高 56%。
- 内部的 grounded clinical QA：相对接地准确率，26B MoE 高 5%，E4B 高 11%。

模型卡另有绝对分数，例如 MedAgentBench 成功率：MedGemma 2 4B 为 53.3，对照 Gemma 4 E4B 为 48.7；MedGemma 2 26B MoE 为 86.3，对照 Gemma 4 26B 为 81.3。MedCalc-Bench Verified 准确率：4B 为 59.1，26B MoE 为 72.8。内部 Grounded Clinical QA 准确率：4B 为 94.8，26B MoE 为 95.6。这些都是官方评测表上的数字，不是你的准确率。AgentEHR 在模型卡里还分成 common 和 rare 两列，和博客里那句相对 31%、2.5 倍以上不是同一行写法，引用时对着出处，不要把两张表揉成一个数。

更关键的是：不要默认「2」在所有任务上都强于 1.5。模型卡的影像评测里，MedGemma 2 4B 有几项低于 MedGemma 1.5 4B，例如 MIMIC-CXR 前五个病况的 Macro F1 是 86.3 对 89.5，PathMCQA 准确率是 63.3 对 70.0，US-DermMCQA 准确率是 68.5 对 73.5。同一张表里也有 2 更高的项，例如 Chest ImaGenome 解剖框的 IoU 是 53.7 对 38.0。模型卡在能力综述里写：MedGemma 2 在医学文本和多模态推理上相对 1.5 有提升；若开发者主要做某些医学图像分类，1.5 仍可继续用。PathMCQA 和 US-DermMCQA 被标注为内部数据集。评测限制还写：评估所用提示以英语为主。

音频也要单独看。模型卡写，医学口授转写只在 4B 上评了，对照里还有专门的 MedASR。若干内部口授集上，MedGemma 2 4B 的词错误率高于 MedASR，例如放射科口授是 10.6% 对 5.4%（越低越好）。不要把「E4B 能听音频」理解成它已经替代了专用的语音识别模型。

## 许可证不是 Apache，下载前要先接受条款

权重使用 [Health AI Developer Foundations 使用条款](https://developers.google.com/health-ai-developer-foundations/terms)，并受 [禁止用途政策](https://developers.google.com/health-ai-developer-foundations/prohibited-use-policy) 约束。这和 Apache License 2.0 不是同一份许可证。入门页写，HAI-DEF Cookbook 的示例是 Apache 2.0，而且只是教学起点，不是完整或已验证的应用。

条款里需要先读到的几条是：再分发时要把第 3.2 节的使用限制写进后续协议，并向接收方提供本协议副本；在适用时，向相关卫生监管机构申请 Health Regulatory Authorization；不得用于禁止用途政策列出的受限用途；不得用于可能导致卫生监管机构将 Google 视为医疗器械「制造商」的用途；也不得违反适用法律法规。Google 不主张拥有你用 HAI-DEF 生成的原创输出的所有权，但你和你的用户对输出及其后续使用单独负责。条款也写明，Google 不会因提供这些服务而被视为在提供医疗建议或医疗服务。

具体能不能商用、要不要额外授权，以你当时打开的条款原文为准，不要只根据这篇概括去做上线决定。

## 这周可以做的五步

样本只用你有权使用、并且去掉姓名、证件号、联系方式、账号和未公开健康信息的材料。每份要能由人在一天内对照原文判断对错。输出只作研究记录，不发给客户，不写进病历，不作为用药或就医建议。

1. 先读模型卡的 Intended Usage、Limitations，以及 HAI-DEF 使用条款和禁止用途政策，把「不是医疗器械，不得直接用于诊断、治疗或临床计算」写进试验备忘。在 Hugging Face 上接受条款之前，不要先把权重拷到公司机器。
2. 按机器选档。有单张 80GB 及以上 GPU、要试多步工具调用或批量服务，用 26B MoE 的 16-bit 权重。有 24GB 级 GPU 或 24GB 及以上的 MacBook Pro，要做全精度对照或微调，用 E4B 的 16-bit 权重。只在 12GB 及以上的手机、平板或桌面上做离线原型，再用官方 .litertlm 包。没有对应硬件，就走 Model Garden，并记下当天的定价和数据保存说明。
3. 上下文和模态按模型卡来，不要混记。E4B 引言是最多 128K，26B MoE 引言是最多 256K，两边都写在 128K 上验证过。要试音频，只用 E4B，并且只用你有权提供的录音，不要打开现场麦克风流。要试工具调用，只接只读、而且材料本身已经脱敏的沙箱。
4. 同一份脱敏材料分给现在的主力模型和你选定的这一档，只记三项：人是否直接采纳、返工几分钟、账单或机器成本。采纳更高并且返工没有变长，才把这一类留在试验名单里。若你主要做某些医学图像分类，也保留 MedGemma 1.5 做对照，不要假设 2 在所有影像任务上都更高。
5. 官方分数只用来决定「先试哪类任务」，不用来填写宣传材料。把 MedAgentBench、MedCalc-Bench 或内部接地问答上的相对提升，写成你自己的准确率或临床有效性，这一步就算失败。

最低限度用这张空表，不要填演示数字。

| 日期 | 任务 | 入口 | 直接采纳 | 返工（分钟） | 花费从哪来 |
| --- | --- | --- | --- | --- | --- |
| 填当天 | 一份你有权使用的脱敏材料 | 26B MoE / E4B 16-bit / E4B .litertlm / Model Garden / 现用模型 | 是或否 | 填分钟 | 账单或「本地机器，单价未公布」 |

## 这几件事直接避开

不要把 MedGemma 2 写成医疗器械，或写成可以给自己、客户或患者下诊断、开方、计算临床评分后直接执行。不要把 Google 博客里超过 1000 万次下载、1000 多个衍生模型，写成 MedGemma 2 当天的成绩，也不要写成临床有效。不要把 Jacaranda Health 或 AIIMS 的案例写成 MedGemma 2 已经在那些机构投产。不要把 26B 的总参数 25.2B、激活 3.8B 和博客里的 26B / 4B 收成一个数，也不要把 256K 和「在 128K 上验证」收成一个窗口。不要按普通笔记本准备 26B 的官方 16-bit 配方，也不要把社区 GGUF 的显存需求写成官方数字。不要把权重许可证写成 Apache。不要把可识别的病历、客户健康档案或密钥送进演示接口。

## 常见问题

### 今天能下载哪几套 MedGemma 2 权重？

官方放出的是两套指令微调权重：Hugging Face 上的 google/medgemma-2-26B-A4B-it（26B MoE，又称 A4B）和 google/medgemma-2-E4B-it（E4B，模型卡也称 4B）。另外还有 litert-community/medgemma-2-e4b-it-litert-lm 的混合精度 4-bit 端侧包。仓库是门禁的，下载前要接受 Health AI Developer Foundations 使用条款。MedGemma 1 和 1.5 仍可在 google/medgemma-release 收藏里找到，不是今天这三套。

### MedGemma 2 是医疗器械吗？能用来看病或开方吗？

不能。Google 官方账号写明，它是供本地护理场景适配和验证的开放起点，不是医疗器械。Google Research 博客和模型卡都写：未经针对你场景的验证、适配或有意义的修改，不要拿它直接使用；输出不得直接用于临床诊断、患者管理、治疗建议、临床计算，或其他直接临床实践，也包括精神与行为健康。输出一律视为初步结果，需要独立核查。

### 本地要什么硬件？笔记本能按官方配方跑起来吗？

不要按普通笔记本去准备 26B 的官方配方。Google Research 博客的选型表写：26B MoE 在 16-bit（bfloat16）下推理内存约 58GB，目标是单张 80GB 及以上 GPU，例如 NVIDIA RTX PRO 6000、H100 或 A100。E4B 的 16-bit 推理内存约 18GB，可在单张 24GB GPU（如 L4、RTX 4090）或 24GB 及以上的 MacBook Pro 上跑。E4B 的 .litertlm 混合精度包推理内存约 4–5GB，面向 12GB 及以上的手机、平板和桌面设备。社区量化版要单独验证，不能当成官方 BF16 配方。

### 许可证是 Apache 吗？

模型权重不是。使用受 Health AI Developer Foundations 使用条款和禁止用途政策约束，下载前要在模型页上接受条款。HAI-DEF Cookbook 的示例代码按 Apache 2.0 授权，那只覆盖食谱源码，不等于权重也是 Apache。条款里还有再分发、不得让监管机构把 Google 视为医疗器械制造商等限制，转售或上线前要自己读原文。

### 官方公布的分数能当选型依据吗？

不能当成你的准确率，也不能当成临床认证。研究博客里的 6%、9%、31%、2.5 倍以上、10%、56%、5%、11%，都是相对 Gemma 4 的官方自测。模型卡上的 MedAgentBench、MedCalc-Bench Verified 和内部接地问答分数，同样是官方评测，不是你的结果。模型卡还显示，MedGemma 2 4B 在若干影像分类项上低于 1.5 4B。用你自己的脱敏材料记采纳和返工。

## 信息来源

- [Google 官方博客：Introducing MedGemma 2](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)（datePublished 2026-12-03T17:00:00+00:00，北京时间 12 月 4 日 01:00）。most advanced open model for healthcare、基于 Gemma 4、可完全离线运行的表述，以及 MedGemma 超过 1000 万次下载、1000 多个衍生模型、Nature Medicine 论文，以这篇为准。Jacaranda Health 和 AIIMS 的案例也以这篇的「已经在使用 MedGemma」口径为准，不要改写成 MedGemma 2 投产。
- [Google Research 博客：Introducing MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)（December 3, 2026）。general availability、超过 6 万名独立用户、2000 多篇文献引用、相对 Gemma 4 的评测口径、约 58GB / 18GB / 4–5GB 推理内存表，以及 Disclaimer，以这篇为准。
- [Health AI Developer Foundations：MedGemma 文档](https://developers.google.com/health-ai-developer-foundations/medgemma) 与 [入门页](https://developers.google.com/health-ai-developer-foundations/medgemma/get-started)（Last updated 2026-12-03 UTC）。isn't clinical-grade、单卡硬件示例、LiteRT-LM 仓库和命令、Model Garden / VPC 部署，以及 Cookbook 为 Apache 2.0、仅是教学起点，以这两页为准。
- Hugging Face 模型卡：[google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it)、[google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it)（2026-12-04 查阅）。25.2B / 3.8B active、约 8B / 4.5B effective、128K 与 256K 的两处口径、音频仅 4B、官方绝对分数、影像项上 4B 与 1.5 的对比、Intended Usage 和 Limitations，以模型卡为准。
- [HAI-DEF 使用条款](https://developers.google.com/health-ai-developer-foundations/terms) 与 [禁止用途政策](https://developers.google.com/health-ai-developer-foundations/prohibited-use-policy)。再分发条件、禁止用途，以及不得让监管机构把 Google 视为医疗器械制造商，以条款原文为准。
- 官方 X：[@sundarpichai](https://x.com/sundarpichai/status/2128536733155479702)（2026-12-03T17:07:58Z，北京时间 12 月 4 日 01:07）及[随后一条](https://x.com/sundarpichai/status/2128536736003481743)，点名 Hugging Face、LiteRT-LM、Ollama 和 Google Cloud Gemini platform。
- 官方 X：[@GoogleDeepMind](https://x.com/GoogleDeepMind/status/2128536778009108496)（2026-12-03T17:08:08Z，北京时间 01:08）。
- 官方 X：[@Google](https://x.com/Google/status/2128538250834772238)（2026-12-03T17:13:59Z，北京时间 01:13）及[跟帖](https://x.com/Google/status/2128538253234151846)（2026-12-03T17:14:00Z）。it's not a medical device 以这条跟帖为准。
- 官方 X：[@GoogleResearch](https://x.com/GoogleResearch/status/2128589957921206527)（2026-12-03T20:39:27Z，北京时间 04:39），介绍 MedGemma 2 与开源 HAI-DEF Cookbook。
