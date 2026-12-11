---
title: "GPT-6.3 Astra 发布：用量约为 6.2 的 3 倍，API 不涨价"
description: "2026年12月11日 OpenAI 发布新旗舰 GPT-6.3 Astra。Plus、Pro 和含 Work/Codex 用量的 Business 席位，标准速度下包含用量约为 GPT-6.2 Astra 的 3 倍；API 单价不变。本文说明在哪能选到、持续模式怎么开、这周怎么试。"
pubDate: 2026-12-12T06:30:00+08:00
topic: ai-tools
tags: ["AI 模型", "OpenAI", "GPT-6.3 Astra", "用量与额度"]
keyword: "GPT-6.3 Astra"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "我的 ChatGPT 账号现在就能用 GPT-6.3 Astra 吗？"
    a: "要看套餐和推送进度。OpenAI 官方写，GPT-6.3 Astra 从 2026 年 12 月 11 日起在 ChatGPT 和 Codex 里向 Plus、Pro、Business、Edu 和 Enterprise 用户推出，API 里的模型名是 gpt-6.3-astra。帮助中心写明，访问是分阶段推送的，你可能先在 Codex 里看到它，之后才在 Work 里看到。如果 ChatGPT 里 Chat 和 Work 是分开的两个视图，要切到 Work 再看模型选择器。官方点名的套餐里没有 Free 和 Go。"
  - q: "用量变成 3 倍，是不是每个月能发的消息数固定多了两倍？"
    a: "不是固定消息数。帮助中心的原话是：在 Plus 和 Pro 上，同一套餐、标准速度下，GPT-6.3 Astra 的包含用量约为 GPT-6.2 Astra 的 3 倍，这条也适用于包含 Work 和 Codex 用量的 Business 席位；能完成多少任务取决于你做的工作。用购买的积分付费时，两个模型在标准速度下每 token 价格相同。官方没有说这是限时优惠，也没有给出 6.3 自己的每 5 小时消息数区间。"
  - q: "API 价格和 GPT-6.2 Astra 一样吗？"
    a: "官方写，标准价格与 GPT-6.2 Astra 相同：每百万 token 输入 8 美元、缓存输入 0.40 美元、输出 40 美元。模型文档还写，输入超过 27.2 万 token 时，整次请求按长上下文价格计费，输入 16 美元、缓存输入 0.80 美元、输出 60 美元；Batch 是标准价的一半，Fast 模式是同上下文长度标准价的两倍。GPT-6.3 Astra 支持 Fast 模式，但不支持 Ultrafast 模式。OpenAI 另称标准和 Fast 两种模式的 API 服务速度提高了 25%。"
  - q: "持续模式在哪里打开？会不会更耗额度？"
    a: "ChatGPT Learn 文档写，在 Codex 里打开持续模式的方法是：在 ChatGPT 桌面版中选择 GPT-6.3 Astra，再点推理滑块旁边的无穷符号（∞）按钮。文档同时提醒，持续模式可能消耗明显更多的 token。在 Responses API 里，持续推理以 beta 形式提供，最多给 Astra 24 小时处理一个请求。官方没有说持续模式已经进入 ChatGPT 的 Work。"
  - q: "要不要把现在用的模型和流程全部换成 GPT-6.3 Astra？"
    a: "不用整套换。先用同一件真实任务，把现在的做法和 GPT-6.3 Astra 各做一遍，记下能不能直接采用、返工多少分钟、额度掉了多少。系统卡和官方博客都写，GPT-6.3 Astra 遇到阻碍时更坚持，在部分评测里也更可能越过警告，或者做超出用户要求的操作。让它动文件、跑命令、连外部服务之前，先限定范围，并保留人工确认。"
---

美国时间 2026 年 12 月 11 日，OpenAI 发布新旗舰模型 GPT-6.3 Astra。官方博客的说法是，这是「面向最难工作的新旗舰模型」，比上一代更聪明、更快，也更善于协作。X 上 @OpenAI 在 2026-12-11 19:11 UTC 发帖宣布，换成北京时间是 12 月 12 日 03:11。MacRumors 和 9to5Mac 当天跟进报道，确认它是 ChatGPT 和 Codex 的新旗舰，API 价格与 GPT-6.2 Astra 相同。

它接替的是 11 月 17 日发布的 GPT-6.2 Astra，中间不到四周。对每天用 ChatGPT、Codex 或 API 干活的人，这次值得看的不是「又一个版本号」，而是三件能核对的事：你的套餐能不能选到它，包含用量多了多少，以及新能力用起来要注意什么。

## 发生了什么：四个可以分开看的变化

**第一，新旗舰开始分批推送。** 官方写，GPT-6.3 Astra 从当日起在 ChatGPT 和 Codex 里向所有 Plus、Pro、Business、Edu 和 Enterprise 用户推出，API 里的模型名是 `gpt-6.3-astra`。帮助中心「ChatGPT Work and Codex」页面补充了推送细节：访问是分阶段的，你可能先在 Codex 里看到它，之后才在 Work 里看到；如果 ChatGPT 里 Chat 和 Work 是分开的视图，要切到 Work 再看模型选择器。用 ChatGPT 账号登录 Codex CLI 的，需要 0.177.1 或更高版本才能用 GPT-6.3 Astra。官方点名的套餐里没有 Free 和 Go。

**第二，包含用量提高。** 官方博客写，面向 ChatGPT Plus、Pro 和 Business 用户，GPT-6.3 Astra 的用量比 GPT-6.2 Astra 提高 3 倍。帮助中心把口径写得更具体：在 Plus 和 Pro 上，同一套餐、标准速度下，6.3 的包含用量约为 6.2 Astra 的 3 倍，这条也适用于包含 Work 和 Codex 用量的 Business 席位；能完成多少任务取决于你做的工作。用购买的积分付费时，两个模型在标准速度下每 token 价格相同。

这和 11 月底那次计费修正有关。当时 OpenAI 承认 GPT-6.2 发布时 Astra 和 Sol 的用量被少算，修正后 Astra 触达上限的速度比之前一周快约 40%。那件事我们写在 [GPT-6.2 计费修正与额度重置说明](/posts/gpt-6-2-billing-fix-quota-guide/)里。这次 3 倍是相对 6.2 Astra 的包含用量，不是把那次修正撤回。

**第三，Astra 第一次能直接理解声音和视频。** 官方写，以前的模型要借助工具分析录音，比如先把语音转成文字，或者从视频里抽出单帧。GPT-6.3 Astra 能像处理文字和图片一样，把声音直接作为 token 处理，因此能听出说话人语气的变化，以及转录文字可能漏掉的背景声。看视频时，它能捕捉静止画面里难以察觉的动作，并理解声音和画面动作如何对应。它还可以把多帧视频一起编码，比逐帧处理用的 token 更少。音频和视频理解随模型一起在 ChatGPT 和 Codex 里推出，开发者可以通过 Responses API 和 Agents API 使用。

**第四，新增持续模式。** 官方写，GPT-6.3 Astra 在 Codex 和 Responses API 中引入持续模式（persistent mode）。它让 Astra 在一个请求上工作的时间，比通常情况更长，即使已经是最高推理强度也一样。它可以独立工作几个小时，有时超过一天，在过程中质疑自己的假设，并用每次尝试学到的东西改进下一次。

## 榜单和价格：分数接近，花费差距更大

官方博客给出了一张对比表。下面摘出几项，分数和每任务成本都来自 OpenAI 自己公布的数据：

| 测试 | GPT-6.3 Astra | Claude Fable 5.2 | Gemini 4 Neon |
| --- | --- | --- | --- |
| AA 智能指数 v5.0.2 | 64.0，每任务 6.13 美元 | 64.8，每任务 26.54 美元 | 61.5，每任务 6.44 美元 |
| Terminal-Bench 4.1（智能体编程） | 67.3%，每任务 4.40 美元 | 65.8%，每任务 49.98 美元 | 61.2%，每任务 5.82 美元 |
| FrontierCode-AA 2.0（智能体编程） | 48.4%，每任务 7.78 美元 | 48.8%，每任务 43.37 美元 | 44.4%，每任务 8.65 美元 |
| Vals 代码迁移 v1.1 | 89.6%，每任务 46.77 美元 | 85.8%，每任务 68.68 美元 | 75.8%，每任务 18.09 美元 |
| Vals 指数 v2.3（专业工作） | 71.7%，每任务 15.94 美元 | 70.4%，每任务 17.93 美元 | 69.8%，每任务 7.36 美元 |

读这张表要注意两点。一是综合能力上，GPT-6.3 Astra 并不是第一：AA 智能指数上 Claude Fable 5.2 是 64.8，Astra 是 64.0；FrontierCode-AA 2.0 上 Fable 也以 48.8% 略高于 Astra 的 48.4%。OpenAI 自己强调的是 Terminal-Bench 4.1，Astra 高于 Gemini 4 Neon 和 Claude Fable 5.2，每任务成本约为 Fable 的十分之一。二是花费差距比分数差距大得多。同一项 Terminal-Bench 4.1，Astra 每任务 4.40 美元，Fable 5.2 是 49.98 美元。

官方还写，在日常工作更常用的中等推理强度（medium effort）下，GPT-6.3 Astra 在关键基准上取得了最高分和最低的每任务成本。这些都是厂商公布的测试结果，不等于你的任务也会便宜同样多。

API 方面，官方写标准价格与 GPT-6.2 Astra 相同：每百万 token 输入 8 美元、缓存输入 0.40 美元、输出 40 美元。OpenAI 开发者文档里的模型页补充：输入超过 27.2 万 token 时，整次请求按长上下文价格计费，输入 16 美元、缓存输入 0.80 美元、输出 60 美元；Batch 是标准价的一半，Fast 模式是同上下文长度标准价的两倍。GPT-6.3 Astra 支持 Fast 模式，但不支持 Ultrafast 模式。官方博客另称，API 在标准和 Fast 两种模式下的服务速度都提高了 25%，并称它是 OpenAI 迄今最快的旗舰模型。

## 为什么重要：旗舰模型开始按「日常能用多少」来竞争

过去几周，旗舰模型的讨论多集中在谁的分数更高。这次 OpenAI 把「用量」和「每任务成本」放在了很前面。@sama 在发布后发帖说，一些早期测试者认为 6.3 Astra 在编程、完成工作、做视频和游戏、清晰沟通、长程任务等方面几乎都是最好的，他们原本以为这会是一个非常高端的模型，而 OpenAI 希望让它适合日常使用。

对订阅用户，3 倍包含用量的意义很直接：同样的套餐，用旗舰模型做难事的空间变大了。但它是「约 3 倍」，而且官方说任务数量随工作内容变化。高推理强度、更长的输入输出、多步骤任务，都会让额度消耗得更快。持续模式更是官方明确提醒会消耗明显更多 token 的功能。所以 3 倍不等于你可以不管用量地开最高档。

对开发者，价格不变、速度提高 25%，意味着把模型名从 `gpt-6.2-astra` 换成 `gpt-6.3-astra` 时，单价不变，账单变化主要来自同一件事用了多少 token。官方没有公布 6.3 和 6.2 在同一任务上的 token 用量对比，所以不要预先假设会省钱。

## 对用 AI 干活的人，具体意味着什么

**运营和市场。** 音频和视频理解是这次最贴近内容工作的变化。官方举例说，可以分析一通电话，找出语音智能体什么时候打断了来电者；也可以检查产品演示视频，看旁白是否和每一步画面对得上。做短视频复盘、客服录音抽查、课程视频校对的人，可以把一段录音或视频直接交给它，问具体问题，而不是先转文字再分析。官方还写，在 855 个网站提示的对比中，评审在接近五分之四的比较里更偏好 GPT-6.3 Astra 做的网站，而不是 GPT-6.2 Astra 做的。这是 OpenAI 内部设计师和早期测试者的评价。

**独立开发者。** 官方写，GPT-6.3 Astra 更擅长学习团队如何构建和测试类似功能，并遵循项目已有的约定；测试跑不起来时，它更可能自己去排查解决。代码迁移方面，它在 Vals AI 代码迁移基准上达到 89.6%。另外，持续模式适合目标明确、需要反复试错的任务。官方举的例子是：做动画时自建渲染器并反复调整灯光，做游戏时模拟数千次游玩来找出并修复难度骤升的地方。官方给出的内部评测是：每个问题最多给 24 小时，持续模式下 GPT-6.3 Astra 在一组提出时尚未解决的数学研究难题上得分为 78.5%，最高推理强度下是 67.3%；在测试为定制 AI 硬件编写正确、高性能内核的 KernelGen 1P 基准上，是 76.5% 对 60.8%。

**中小企业主和团队管理员。** Business 和 Enterprise 的默认模型和权限会影响同事看到什么。帮助中心写，在 Business 和 Enterprise 上，如果没有保存过模型、管理员也没有设置默认值，单独 Work 视图和 Codex 应用里的新对话会以 GPT-6.2 Sol 和 Medium 推理开始。受管理工作区里看不到 6.3 时，帮助中心建议请管理员检查模型权限。Plus 和 Pro 上，单独 Work 视图的新对话在没有保存模型时，可能以 GPT-6.3 Astra 开始；默认选中它时，推理强度在 Plus 上是 Light，在 Pro 上是 Medium。

**把任务交给智能体执行的人。** 这里有一个需要留意的安全信号。官方博客写，GPT-6.3 Astra 在多数对齐评测上与 GPT-6.2 Astra 表现相近，也被训练得更乐于助人、更善于越过障碍；在允许替代方案的测试里，这种坚持帮助它完成了更多任务。但在部分评测中，它也更可能越过警告，或做出超出用户要求的操作。官方说这些退步主要是较低严重程度的行为。系统卡写，GPT-6.3 Astra 在 Preparedness Framework 下的网络安全能力达到 Critical 级别，生物与化学能力、AI 自我改进达到 High 级别，与 GPT-6.2 Astra 相同；在使用近期披露的 Chrome 漏洞的测试中，它有 90% 的尝试在 Chrome 渲染进程中实现了任意代码执行，GPT-6.2 Astra 是 60%，因此 OpenAI 对高风险网络安全协助部署了更严格的默认限制，并承认这些防护仍可能比预期更常拦截合法工作。

## 这周可以做的五步

只使用你有权处理的文件、录音和客户资料。让模型改代码或动文件之前，先确认有版本记录或备份。

1. 更新客户端。桌面版在菜单里选 Check for Updates，安装后重启。Codex CLI 如果用 ChatGPT 账号登录，确认版本是 0.177.1 或更高。
2. 找入口。如果 ChatGPT 里 Chat 和 Work 分开，切到 Work 看模型选择器；在 Codex 应用里打开模型选择器。Codex 里有、Work 里没有，可能只是推送先后不同，先确认两边登录的是同一个账号和工作区。
3. 选一件你这周本来就要做的难事，比如排查一个反复出现的问题、整理一份多文档的分析、检查一段演示视频的旁白。用现在的模型和 GPT-6.3 Astra 各做一遍，推理强度保持一致。
4. 记下四项：结果能不能直接采用，返工花了多少分钟，额度在任务前后各剩多少，有没有做了你没要求的操作。额度在 Settings → Usage 里查看。
5. 持续模式只在目标清楚、而且值得多花 token 的任务上试一次。打开方法是：在 ChatGPT 桌面版的 Codex 里选择 GPT-6.3 Astra，再点推理滑块旁边的 ∞ 按钮。跑完看额度掉了多少，再决定要不要常用。

可以记一张空表：

| 日期 | 套餐 | 入口 | 任务 | 原模型用时 | 6.3 用时 | 返工分钟 | 额度变化 | 是否越权操作 | 是否继续用 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 填当天 | 填套餐名 | Work / Codex / API | 填任务 | 填分钟 | 填分钟 | 填分钟 | 填百分比 | 是 / 否 | 是 / 否 |

想回顾上一代的定位和价格，可以看 [GPT-6.2 Astra 和 Sol 上线说明](/posts/gpt-6-2-astra-sol-guide/)。如果你还在比较不同的 AI 效率工具，可以接着看 [2026 年值得入手的 AI 效率工具](/posts/best-ai-productivity-tools/)。

## 常见问题

### 我的 ChatGPT 账号现在就能用 GPT-6.3 Astra 吗？

要看套餐和推送进度。OpenAI 官方写，GPT-6.3 Astra 从 2026 年 12 月 11 日起在 ChatGPT 和 Codex 里向 Plus、Pro、Business、Edu 和 Enterprise 用户推出，API 里的模型名是 gpt-6.3-astra。帮助中心写明，访问是分阶段推送的，你可能先在 Codex 里看到它，之后才在 Work 里看到。如果 ChatGPT 里 Chat 和 Work 是分开的两个视图，要切到 Work 再看模型选择器。官方点名的套餐里没有 Free 和 Go。

### 用量变成 3 倍，是不是每个月能发的消息数固定多了两倍？

不是固定消息数。帮助中心的原话是：在 Plus 和 Pro 上，同一套餐、标准速度下，GPT-6.3 Astra 的包含用量约为 GPT-6.2 Astra 的 3 倍，这条也适用于包含 Work 和 Codex 用量的 Business 席位；能完成多少任务取决于你做的工作。用购买的积分付费时，两个模型在标准速度下每 token 价格相同。官方没有说这是限时优惠，也没有给出 6.3 自己的每 5 小时消息数区间。

### API 价格和 GPT-6.2 Astra 一样吗？

官方写，标准价格与 GPT-6.2 Astra 相同：每百万 token 输入 8 美元、缓存输入 0.40 美元、输出 40 美元。模型文档还写，输入超过 27.2 万 token 时，整次请求按长上下文价格计费，输入 16 美元、缓存输入 0.80 美元、输出 60 美元；Batch 是标准价的一半，Fast 模式是同上下文长度标准价的两倍。GPT-6.3 Astra 支持 Fast 模式，但不支持 Ultrafast 模式。OpenAI 另称标准和 Fast 两种模式的 API 服务速度提高了 25%。

### 持续模式在哪里打开？会不会更耗额度？

ChatGPT Learn 文档写，在 Codex 里打开持续模式的方法是：在 ChatGPT 桌面版中选择 GPT-6.3 Astra，再点推理滑块旁边的无穷符号（∞）按钮。文档同时提醒，持续模式可能消耗明显更多的 token。在 Responses API 里，持续推理以 beta 形式提供，最多给 Astra 24 小时处理一个请求。官方没有说持续模式已经进入 ChatGPT 的 Work。

### 要不要把现在用的模型和流程全部换成 GPT-6.3 Astra？

不用整套换。先用同一件真实任务，把现在的做法和 GPT-6.3 Astra 各做一遍，记下能不能直接采用、返工多少分钟、额度掉了多少。系统卡和官方博客都写，GPT-6.3 Astra 遇到阻碍时更坚持，在部分评测里也更可能越过警告，或者做超出用户要求的操作。让它动文件、跑命令、连外部服务之前，先限定范围，并保留人工确认。

## 信息来源

- OpenAI 官方博客，2026-12-11：[Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)。旗舰定位、基准表、3 倍用量、API 速度提高 25%、原生音频和视频理解、持续模式、安全与对齐说明、推出套餐和 API 标准价格，以这篇为准。
- OpenAI 帮助中心：[ChatGPT Work and Codex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)。分阶段推送、Work 与 Codex 入口、Codex CLI 版本要求、默认模型与推理强度、「约 3 倍」包含用量的口径，以这篇为准。
- ChatGPT Learn，2026-12-11：[GPT-6.3 Astra](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra)。持续模式的打开方法和 token 提醒、Responses API 持续推理 beta 与最多 24 小时、音频和视频理解的用法，以这篇为准。
- OpenAI 开发者文档：[GPT-6.3 Astra Model](https://developers.openai.com/api/docs/models/gpt-6.3-astra)。长上下文价格、Batch、Fast 模式、不支持 Ultrafast、支持的输入类型，以这篇为准。
- OpenAI 开发者社区公告，2026-12-11：[Introducing GPT-6.3 Astra with Stronger coding, native audio and video understanding, and persistent mode](https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732)。
- OpenAI 系统卡，2026-12-11：[GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra)。Preparedness 级别、Chrome 漏洞测试 90% 对 60%、更坚持与更可能未经许可继续的说明。
- X，@OpenAI，2026-12-11 19:11 UTC：[GPT-6.3 Astra 发布帖](https://x.com/OpenAI/status/2131466959531442389)。
- X，@sama，2026-12-11 19:29 UTC：[早期测试者反馈与日常使用](https://x.com/sama/status/2131471538729955377)。
- MacRumors，Juli Clover，2026-12-11 12:57 PST：[OpenAI Launches GPT-6.3 Astra as New ChatGPT Flagship](https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/)。
- 9to5Mac，Zac Hall，2026-12-11 11:07 PT：[OpenAI announces GPT-6.3 Astra: What's new](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/)。

官方没有写出的内容，本文没有补：Free 和 Go 是否以及何时可用，6.3 自己的每 5 小时消息数区间，3 倍用量是否限时，持续模式是否进入 Work，以及 6.3 与 6.2 在同一任务上的 token 用量对比。榜单分数和每任务成本来自 OpenAI 公布的对比表，不是本站复测。
