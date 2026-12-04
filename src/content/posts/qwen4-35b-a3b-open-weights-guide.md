---
title: "Qwen4-35B-A3B 权重今天能下：Apache 许可，别和 Max 混为一谈"
description: "2026年12月4日通义千问开放 Qwen4-35B-A3B 权重。本文核对 Apache 2.0、本机入口和百炼单价，并说明它不是 Qwen4-Max。"
pubDate: 2026-12-04T18:00:00+08:00
topic: ai-tools
tags: ["AI 模型", "通义千问", "开源权重", "Qwen"]
keyword: "Qwen4-35B-A3B 开源"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "Qwen4-35B-A3B 和 Qwen4-Max 是同一个模型吗？"
    a: "不是。Qwen4-Max 是 2026 年 11 月 16 日上线的旗舰，权重不开放，只能走云端接口，本站当时写过专门说明。今天开放的是同一架构系列里的 Qwen4-35B-A3B：Hugging Face 模型卡写 35B、激活 3B，另加 20B n-gram embedding 和 2B MTP，许可证是 Apache 2.0，权重可以下载。模型卡也把它和 Qwen4-Max 分开写。不要把 Max 的能力和单价套到这一档上，也不要指望用这一档去替代 Max 的全部工作。"
  - q: "今天能从哪里下载，许可证是什么？"
    a: "官方权重在 Hugging Face 的 Qwen/Qwen4-35B-A3B。Hugging Face 与 Qwen 团队合作的介绍博客写明许可是 Apache-2.0，并列出 BF16、FP8、OMLX 和 GGUF 等检查点。官方账号 @Alibaba_Qwen 的发布帖同样写 open-weight under Apache 2.0。llama.cpp 的官方量化在 ggml-org/Qwen4-35B-A3B-GGUF，提供 Q4_K_M、Q6_K 和 Q8_0。云端调用的模型 ID 是 qwen4-35b-a3b，见阿里云百炼价格页和 Model Studio 模型页。商用和再分发前要自己打开仓库里的 LICENSE 原文，本文不是法律意见。"
  - q: "笔记本能不能按官方配方跑起来？1M 上下文是不是随便开？"
    a: "不要按「普通笔记本插一张消费级显卡，就能按 BF16 官方配方跑满 1M 上下文」去准备。vLLM 的 Day-0 博客写：FP8 检查点模型约 39.7GB、N-gram 表约 20.5GB，BF16 检查点分别约 72.7GB 和 41GB；N-gram 表可以放在主机内存。ggml-org 的 GGUF 模型卡给出常驻内存：Q4_K_M 为 21.9GB，Q6_K 为 29.2GB，Q8_0 为 37.6GB，BF16 为 70.1GB；在 llama.cpp 默认 lazy-mode 下，n-gram 表按需从磁盘读取，该模型卡写 Q4_K_M 可在 32GB Mac、Q6_K 在 48GB Mac、Q8_0 在 64GB Mac 上运行。这些是官方合作仓和官方引擎当天公布的数字，不是你这台机器、也不是满 1M 上下文时的实际占用。1M 是原生窗口上限，单次请求还受输出长度和推理占用限制。"
  - q: "百炼上怎么计费？思考模式更贵吗？"
    a: "以 2026-12-04 打开的阿里云百炼模型价格页为准。带免费额度和「Batch调用半价」说明的那张表里，qwen4-35b-a3b 在 0 至 1M 输入区间、非思考和思考模式同价：每百万 token 输入 0.4 元，输出（思维链+回答）2.4 元，另有自开通或模型发布等较晚者起 90 天内 100 万 Token 的免费额度。同一页上，「全球」部署范围也是 0.4 元 / 2.4 元，「国际」部署范围是 0.438 元 / 2.625 元。英文 Model Studio 文档另有美元单价，例如 International 输入 0.06 美元、输出 0.36 美元。不要把人民币表和美元表换算成同一组数。思考不另加一档单价，但思考会拉长按输出计费的 token，账单仍可能更高。改预算前再打开价格页。"
  - q: "官方说它能打过 Qwen3.8-27B、接近 Flash-Next，我能直接换掉现在的模型吗？"
    a: "不能整站换。官方 X 写它优于稠密的 Qwen3.8-27B，并以约三分之一的规模接近 Qwen3.8-Flash-Next。Hugging Face 介绍博客也写，它在不少任务上可与更大的 Qwen 3.8 Flash Next 相比，部分任务更好，具体分数以模型卡为准。这些是官方自述和指向模型卡的评测，不是你的采纳率。先用三件真实任务对照质量和返工，再决定哪一类留下。"
---

2026 年 12 月 4 日，阿里巴巴通义千问团队开放了 Qwen4-35B-A3B 的权重。官方账号 [@Alibaba_Qwen](https://x.com/Alibaba_Qwen/status/2128672205282435077) 的发布帖时间是 2026-12-04T02:06:17Z，对应亚洲/上海时间 10:06，正文写明：权重按 Apache 2.0 开放；这是原生多模态 MoE，35B 总参数、3B 激活，原生 1M token 上下文；并称它优于稠密的 Qwen3.8-27B，以约三分之一的规模接近 Qwen3.8-Flash-Next。同一天，Hugging Face 发布了与 Qwen 团队合作的介绍博客 [Welcome Qwen 4: Cutting-edge intelligence on-device](https://huggingface.co/blog/qwen4)，日期写 Published December 4, 2026；官方模型卡在 [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)。阿里云 Model Studio 的英文新模型说明把条目写在 2026-12-04，并称它是通义千问最新旗舰系列的开源版本。

对还在用 AI 写材料、改表格、改一页代码，或者想把模型放到自己机器上的人，当天能核对的不是「又一个开源大模型」，而是六件已经能核对的事：权重今天能下，许可证是 Apache 2.0；它不是 [Qwen4-Max](/posts/qwen4-max-guide/)；本机和云端都有入口；参数和体积有几套官方写法，不要收成一个数；百炼上已经有按量单价；1M 上下文是窗口上限，不是「笔记本随便开满」。任务怎么拆，仍按 [按任务分工，不要整站换新](/posts/october-ai-model-roles/)。文中价格的核对日期是 2026 年 12 月 4 日。页面会改，改生产预算之前再打开一次价格页。

## 今天发布的是什么，哪些已经能用

11 月 16 日 Qwen4-Max 正式上线时，官方的说法是更小规模的 Qwen4 以后会开放权重，当时没有给出日期。今天这一档把那句话落到了可以下载的仓库上。模型卡把 Qwen4-Max 写成该系列旗舰，并写在同一架构和训练方法之上，Qwen4 的开源系列现在上路。不要把「系列开源」听成「Max 也可以下」。

已经能核对的入口有这些：

- 官方权重：[Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)。Hugging Face 博客还写了 BF16、FP8、OMLX 和 GGUF 量化版本。vLLM 的 Day-0 说明里，服务命令使用的 FP8 仓库是 [Qwen/Qwen4-35B-A3B-FP8](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8)。
- 本机量化：Hugging Face 博客写，llama.cpp 与 Llama App 当天支持，官方量化在 [ggml-org/Qwen4-35B-A3B-GGUF](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)，具体是 `Q4_K_M`、`Q6_K` 和 `Q8_0`。博客给出的启动示例是 `llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q6_K`。
- 推理引擎：Hugging Face 博客列出的 Day-0 支持包括 transformers、llama.cpp / Llama App、vLLM、SGLang、TRL、Inference Providers 和 Inference Endpoints，以及 MLX。模型卡还点名了 ollama、unsloth、mlx-vlm、LiteRT-LM，以及 SGLang、vLLM、TokenSpeed 的正式服务说明。vLLM 官方 Day-0 博客是 [Qwen4-35B-A3B on vLLM: Day-0 Support](https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b)。
- 云端调用：模型卡建议优先通过 API 集成，并写 Chat Completions API 可在多数推理框架以及 Qwen Cloud 上使用。阿里云百炼价格页和 Model Studio 模型页上的模型 ID 是 `qwen4-35b-a3b`。英文模型页写 Updated at: 2026-12-04 02:06:53。

原生模态以官方页为准：文本、图像和视频输入，文本输出。阿里云英文模型页还写支持流式输出、函数调用、结构化输出、联网搜索、深度思考、显式和隐式缓存，以及微调；Batch inference 和 Batch Chat 仅在北京可用。这些是产品能力开关，不是「打开就能替代你现在的整条流水线」。

## 几套官方规格，不要收成一个数

参数库存有不止一种官方写法。引用时对着出处，不要自行加总后再对外说成「就是 56B」或「就是 3B」。

| 字段 | 写法 | 出处 |
| --- | --- | --- |
| 开发者 | Qwen Team / 阿里巴巴通义千问 | 模型卡、官方 X |
| 发布日 | 2026 年 12 月 4 日 | 官方 X（10:06，亚洲/上海）；Hugging Face 博客 Published December 4, 2026；阿里云新模型说明 2026-12-04 |
| 许可证 | Apache-2.0 | 官方 X、Hugging Face 博客 |
| 类型 | 带视觉编码器的因果语言模型；原生多模态 MoE | 模型卡、Hugging Face 博客 |
| 总参数 / 激活 | 模型卡：35B with 3B activated, plus 20B n-gram embedding and 2B MTP。官方 X：35B total, 3B activated。阿里云英文页：35 billion total, approximately 3 billion activated per step。Hugging Face 博客：约 35B 主参数、每 token 约 3.8B 激活、约 20.5B PLE，合计约 56B | 四处并列，不要收成一个数 |
| 专家 | 256 个 routed，每 token 激活 8 个，外加 1 个 shared | 模型卡、Hugging Face 博客 |
| 层数与结构 | 40 层；10 ×（3 层 Gated DeltaNet → MoE，再 1 层 Qwen Sparse Attention → MoE） | 模型卡 |
| 上下文 | 模型卡写 1,048,576 natively；官方 X 和博客写 1M；阿里云模型页写 1,000,000 | 三处不要收成一个写法 |
| 云端长度上限 | 非思考：最大输入 991K、最大输出 128K；思考：最大输入 983K、最大输出 256K，思维链最长 256K。输入和输出不能在同一次请求里同时顶格 | 阿里云英文模型页 |
| 思考档位 | `reasoning_effort` 为 `xhigh`、`high`（默认）、`low`、`off`；默认 `preserve_thinking` 开启 | 模型卡、Hugging Face 博客 |

1M 或 1,048,576 是原生窗口。阿里云模型页写明：输入和输出不能在同一次请求里都取到最大值。单次请求实际能带多少，还受你设置的输出长度和推理占用限制。不要把「原生 1M」写成「你这台机器已经按 1M 跑通」。

## 本机要多大的机器，数字要带着出处

「开放权重」不等于「随便一台笔记本按官方 BF16 配方就能跑」。下面只采用当天官方合作仓和官方引擎写明的数字。

vLLM 的 Day-0 博客写：FP8 检查点里，模型约 39.7GB，N-gram 表约 20.5GB；BF16 检查点分别约 72.7GB 和 41GB。N-gram 表若放在 GPU 上会占去那 20.5GB，vLLM 选择把它放在固定的主机内存里，每个 token 只读其中几行。同一篇博客还写，结合模型训练使用的 NVFP4 KV cache 和 Gated DeltaNet，1M token 上下文的 KV 可以被降到 8 GiB。这是 vLLM 在其支持的硬件和配置下的说法，不是消费级单卡的通用承诺。它给出的 Docker 示例面向 NVIDIA（镜像 `vllm/vllm-openai:qwen4`，检查点 `Qwen/Qwen4-35B-A3B-FP8`）以及 AMD MI350X / MI355X；并写阿里巴巴平头哥通过 vllm-sail 插件在镇武 PPU 上提供支持。没有这一档机器，先走百炼或已有接口测质量。

本机量化看 ggml-org 的 GGUF 模型卡，这是 Hugging Face 博客点名的官方量化仓库：

| 量化 | 文件体积 | 常驻内存（RAM） | 模型卡补充 |
| --- | --- | --- | --- |
| BF16 | 111.1 GB | 70.1 GB | 从原始 BF16 转换，含 20B n-gram 表 |
| Q8_0 | 59.4 GB | 37.6 GB | 近无损 8-bit |
| Q6_K | 51.0 GB | 29.2 GB | 6-bit |
| Q4_K_M | 36.0 GB | 21.9 GB | imatrix 校准的 4-bit |
| mmproj（BF16） | 903 MB | — | 视觉编码器 |
| MTP 头（BF16 / Q8_0 / Q4_K_M） | 3.76 / 2.02 / 1.29 GB | — | 可选的 1 层推测解码头 |

该模型卡还写：在 llama.cpp 默认的 `--lazy-mode auto` 下，n-gram 表留在磁盘、按需读取，因而 `Q4_K_M` 可在 32GB Mac、`Q6_K` 在 48GB Mac、`Q8_0` 在 64GB Mac 上运行。这是「常驻内存 + lazy-mode」口径，不是满 1M 上下文、也不是带上视觉和 MTP 之后的峰值。社区量化（例如 Unsloth 自己的 GGUF 档位表）要单独验证，不能写成官方 BF16 或 ggml-org 这张表的替代数字。

Hugging Face 博客补充了一条可核对的速度说明：在 Apple Silicon M5 上用 Q4 量化、开启 3 个 MTP draft token 时，他们测到生成速度提高 22%。这是博客里的一次测试，不是你这台机器的承诺。MLX 方面，博客写可用 oMLX 和 mlx-lm，并给出文本示例仓库 `mlx-community/Qwen4-35B-A3B-4bit-text`；同时写 mlx-lm 对语言模型的支持还在进入官方仓库的路上。引用时把「已经能试」和「官方仓库尚未合入」分开。

## 百炼单价怎么读，不要和 Max 混用

先在云端试质量，再决定要不要下载权重，对多数小团队更省事。模型 ID 是 `qwen4-35b-a3b`，不要写成 `qwen4-max`。

2026-12-04 打开的 [阿里云百炼模型价格页](https://help.aliyun.com/zh/model-studio/model-pricing) 里，带「Batch调用半价」和免费额度说明的那张表写：`qwen4-35b-a3b` 在非思考和思考模式下，单次请求输入 0 至 1M token，每百万 token 输入 0.4 元，输出（思维链+回答）2.4 元；免费额度为 100 万 Token，有效期为自开通百炼、模型发布或申请通过之日起 90 天内，以较晚者为准。同一页按部署范围另列：「全球」也是 0.4 元 / 2.4 元，「国际」是 0.438 元 / 2.625 元。页面写明上下文缓存享有折扣，Batch 为实时推理价的一半。

英文 [Model Studio 模型页](https://www.alibabacloud.com/help/en/model-studio/qwen4-35b-a3b) 另有美元单价。该页的 International 部署范围表写：输入 0.06 美元、输出 0.36 美元，每百万 token；缓存命中 0.003 美元；显式缓存创建 5 分钟 0.075 美元、1 小时 0.12 美元。页上还有一组 0.057 / 0.339 美元的表，对应其他部署范围。不要把人民币表和美元表换算成同一组数，也不要把 11 月 16 日核对的 Qwen4-Max 北京单价（每百万 token 输入 10 元、输出 30 元）套到这一档上。

思考和非思考在上述人民币表里同价，思考 token 按输出计费。单价相同不等于一次任务一样贵：开启思考、或把 `reasoning_effort` 调到 `xhigh`，按输出计费的 token 会变长，账单可以更高。模型卡还提醒：在多轮智能体任务里，调低思考档位不一定缩短总耗时，因为分析不足可能带来更多失败和重试。缓存也不是「打开就更便宜」——创建缓存要另付费用，只调用一次时可能更贵。改预算前再打开价格页和模型页。

## 官方分数怎么读，不要当成你的准确率

官方 X 的发布帖写：它优于稠密的 Qwen3.8-27B，并以约三分之一的规模接近 Qwen3.8-Flash-Next。Hugging Face 介绍博客写，Qwen 团队把基准放在模型卡上；该模型在不少任务上可与更大的 Qwen 3.8 Flash Next 相比，部分任务更好。模型卡的 Benchmark Results 一节注明：Terminal Bench 4.1、FrontierCode-AA 2.0、AA-Briefcase v1.1 和 AutomationBench-AA 的分数引自 Artificial Analysis；APEX-Agents v1.1 引自 Mercor 榜单；Work360 是他们自建的、用于评估工业和专业工作流的基准。

这些都是官方自述、第三方榜单或厂商自有框架，不是你的采纳率，也不是「换掉现有模型后账单和返工一定变好」的保证。要把某一项分数写进选型材料，请打开模型卡原文对照，不要转抄二手摘要。聊天和 API 都先拿同一件真实任务对照质量和返工。

抽样参数以模型卡为准。思考模式建议 `temperature=1.0`、`top_p=0.95`、`top_k=20`、`min_p=0.0`、`presence_penalty=0.0`、`repetition_penalty=1.0`；非思考模式建议 `temperature=0.7`、`top_p=0.80`、`top_k=20`、`min_p=0.0`、`presence_penalty=1.5`、`repetition_penalty=1.0`。默认是思考模式 `reasoning_effort="high"`，并开启 `preserve_thinking`。各推理框架对采样参数的支持并不完全一致，以你使用的引擎文档为准。

## 这周可以做的五步

样本只用你有权使用、并且去掉姓名、证件号、联系方式、账号和未公开业务数据的材料。每份要能由人在一天内对照原文判断对错。输出先作为试验记录，不要直接发给客户或写进生产系统。

1. 先分清两档。需要旗舰能力、可以继续走云端的任务，仍按 [Qwen4-Max 的说明](/posts/qwen4-max-guide/) 单独评估，不要把今天的开放权重理解成 Max 已经能本机部署。需要把权重放在自己机器上、或想先用更低单价试质量的任务，才进入 `qwen4-35b-a3b` 这条线。
2. 没有对应本机硬件时，先用百炼或 Qwen Cloud 的 `qwen4-35b-a3b` 接口。记下当天打开的价格页：国内带免费额度的那张表是每百万 token 输入 0.4 元、输出 2.4 元；国际部署范围是 0.438 元 / 2.625 元。用预发密钥跑三件真实任务，分别试 `off`、`high`，必要时再试 `xhigh`，记下输入、输出、思考 token、缓存命中、耗时和人工返工。
3. 有 32GB 及以上统一内存的 Mac，或常驻内存吃得下约 22GB 的机器，才按 ggml-org 模型卡去试 `Q4_K_M`；48GB、64GB 再分别对应 `Q6_K` 和 `Q8_0`。这是 lazy-mode 口径。要对照更接近原精度的表现，先看 vLLM 博客里的 FP8 / BF16 体积，没有那种机器就不要强行本机 BF16。视觉任务还要加上 mmproj，不要只用纯文本命令去判断多模态质量。
4. 同一份材料分给现在的主力模型、`qwen4-35b-a3b`，以及你仍在用的 Qwen4-Max（如果有）。只记三项：人是否直接采纳、返工几分钟、花费从哪来。采纳更高并且返工没有变长，才把这一类留在试验名单里。
5. 官方「优于 Qwen3.8-27B、接近 Flash-Next」只用来决定「先试哪类任务」，不用来填写宣传材料或立刻改生产默认模型。许可证按 Apache 2.0 原文理解再分发或商用，不要只根据这篇概括做上线决定。

最低限度用这张空表，不要填演示数字。

| 日期 | 任务 | 入口 | 思考档位 | 直接采纳 | 返工（分钟） | 花费从哪来 |
| --- | --- | --- | --- | --- | --- | --- |
| 填当天 | 一份你有权使用的脱敏材料 | 百炼 qwen4-35b-a3b / GGUF Q4_K_M 或 Q6_K / 现用模型 / Qwen4-Max | off / high / xhigh | 是或否 | 填分钟 | 账单或「本地机器」 |

## 这几件事直接避开

不要把 Qwen4-35B-A3B 写成 Qwen4-Max，或写成 Max 的权重已经开放。不要把模型卡里的 35B / 3B 激活、20B n-gram、2B MTP，和 Hugging Face 博客里的约 3.8B 激活、约 20.5B PLE、约 56B 合计，收成一个对外宣传的参数。不要把 1,048,576、1M 和云端的 991K / 128K、983K / 256K 收成同一个可承诺窗口。不要按普通 8GB 或 16GB 笔记本准备官方 BF16 配方，也不要把 Unsloth 等社区量化的显存表写成 ggml-org 或 vLLM 的官方数字。不要把 11 月 16 日的 Max 单价套到这一档，也不要把人民币价格和美元价格换算后写进预算。不要把官方「接近 Flash-Next」写成你的准确率。不要把可识别的客户数据或密钥送进尚未审查过的演示接口。

## 常见问题

### Qwen4-35B-A3B 和 Qwen4-Max 是同一个模型吗？

不是。Qwen4-Max 是 2026 年 11 月 16 日上线的旗舰，权重不开放，只能走云端接口，本站当时写过专门说明。今天开放的是同一架构系列里的 Qwen4-35B-A3B：Hugging Face 模型卡写 35B、激活 3B，另加 20B n-gram embedding 和 2B MTP，许可证是 Apache 2.0，权重可以下载。模型卡也把它和 Qwen4-Max 分开写。不要把 Max 的能力和单价套到这一档上，也不要指望用这一档去替代 Max 的全部工作。

### 今天能从哪里下载，许可证是什么？

官方权重在 Hugging Face 的 Qwen/Qwen4-35B-A3B。Hugging Face 与 Qwen 团队合作的介绍博客写明许可是 Apache-2.0，并列出 BF16、FP8、OMLX 和 GGUF 等检查点。官方账号 @Alibaba_Qwen 的发布帖同样写 open-weight under Apache 2.0。llama.cpp 的官方量化在 ggml-org/Qwen4-35B-A3B-GGUF，提供 Q4_K_M、Q6_K 和 Q8_0。云端调用的模型 ID 是 qwen4-35b-a3b，见阿里云百炼价格页和 Model Studio 模型页。商用和再分发前要自己打开仓库里的 LICENSE 原文，本文不是法律意见。

### 笔记本能不能按官方配方跑起来？1M 上下文是不是随便开？

不要按「普通笔记本插一张消费级显卡，就能按 BF16 官方配方跑满 1M 上下文」去准备。vLLM 的 Day-0 博客写：FP8 检查点模型约 39.7GB、N-gram 表约 20.5GB，BF16 检查点分别约 72.7GB 和 41GB；N-gram 表可以放在主机内存。ggml-org 的 GGUF 模型卡给出常驻内存：Q4_K_M 为 21.9GB，Q6_K 为 29.2GB，Q8_0 为 37.6GB，BF16 为 70.1GB；在 llama.cpp 默认 lazy-mode 下，n-gram 表按需从磁盘读取，该模型卡写 Q4_K_M 可在 32GB Mac、Q6_K 在 48GB Mac、Q8_0 在 64GB Mac 上运行。这些是官方合作仓和官方引擎当天公布的数字，不是你这台机器、也不是满 1M 上下文时的实际占用。1M 是原生窗口上限，单次请求还受输出长度和推理占用限制。

### 百炼上怎么计费？思考模式更贵吗？

以 2026-12-04 打开的阿里云百炼模型价格页为准。带免费额度和「Batch调用半价」说明的那张表里，qwen4-35b-a3b 在 0 至 1M 输入区间、非思考和思考模式同价：每百万 token 输入 0.4 元，输出（思维链+回答）2.4 元，另有自开通或模型发布等较晚者起 90 天内 100 万 Token 的免费额度。同一页上，「全球」部署范围也是 0.4 元 / 2.4 元，「国际」部署范围是 0.438 元 / 2.625 元。英文 Model Studio 文档另有美元单价，例如 International 输入 0.06 美元、输出 0.36 美元。不要把人民币表和美元表换算成同一组数。思考不另加一档单价，但思考会拉长按输出计费的 token，账单仍可能更高。改预算前再打开价格页。

### 官方说它能打过 Qwen3.8-27B、接近 Flash-Next，我能直接换掉现在的模型吗？

不能整站换。官方 X 写它优于稠密的 Qwen3.8-27B，并以约三分之一的规模接近 Qwen3.8-Flash-Next。Hugging Face 介绍博客也写，它在不少任务上可与更大的 Qwen 3.8 Flash Next 相比，部分任务更好，具体分数以模型卡为准。这些是官方自述和指向模型卡的评测，不是你的采纳率。先用三件真实任务对照质量和返工，再决定哪一类留下。

## 信息来源

- [官方 X：@Alibaba_Qwen 发布帖](https://x.com/Alibaba_Qwen/status/2128672205282435077)（2026-12-04T02:06:17Z，亚洲/上海时间 10:06）
- [Hugging Face 博客：Welcome Qwen 4: Cutting-edge intelligence on-device](https://huggingface.co/blog/qwen4)（Published December 4, 2026）
- [Hugging Face 模型卡：Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [ggml-org/Qwen4-35B-A3B-GGUF](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)（Hugging Face 博客点名的官方 GGUF 仓库）
- [vLLM Day-0 博客：Qwen4-35B-A3B on vLLM: Day-0 Support](https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b)
- [阿里云百炼模型价格](https://help.aliyun.com/zh/model-studio/model-pricing)（2026-12-04 核对的人民币单价）
- [Alibaba Cloud Model Studio：qwen4-35b-a3b 模型页](https://www.alibabacloud.com/help/en/model-studio/qwen4-35b-a3b)（Updated at: 2026-12-04 02:06:53；含上下文上限与美元单价）
- [Alibaba Cloud Model Studio：Newly released models](https://help.aliyun.com/en/model-studio/newly-released-models)（2026-12-04 条目）
