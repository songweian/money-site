---
title: "Gemini 4 Live 上线：首包音频 0.39 秒，先分清入口和账单"
description: "2026年12月2日，Google 发布 Gemini 4 Live 与 Live Translate。官方称首包音频 0.39 秒、翻译等待近乎减半。本文核对已开放入口、开发者预览，以及付费档音频单价。"
pubDate: 2026-12-03T06:30:00+08:00
topic: ai-tools
tags: ["Gemini", "Gemini 4 Live", "语音模型", "Google"]
keyword: "Gemini 4 Live"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "今天在 Gemini 应用里就能用 Gemini 4 Live 吗？"
    a: "官方博客把「面向所有人」的入口写成：Gemini 应用里的 Gemini Live、Search Live，以及智能眼镜（现已开放预购，12 月 10 日上架）。@GoogleAI 在 2026-12-02T17:16:00Z 的帖子用了同一组口径。这不等于每一个账号、每一个地区的应用里都已经看到新模型，页面有没有入口以产品为准。Search Live 的实时可视化回复，博客写的是未来几周内全球逐步推出，不要按「今天已经全部到位」来安排演示。"
  - q: "Google Meet 里现在能用 Live Translate 吗？是不是 70 多种语言？"
    a: "要分开记。官方博客和更新日志把「70 多种语言」写在 Gemini 4 Live Translate 这款模型，以及全球范围内的 Google 翻译应用（Android 和 iOS，可用任意耳机）上。更新日志还写了 4,900 多对语言组合。Google Meet 上，博客写：符合条件的 Google AI 订阅用户现在可以在通话里用更低延迟、更准确的语音翻译；符合条件的 Workspace 订阅用户是 Coming soon。不要把模型能力、翻译应用和 Meet 里已经对你的套餐开放的语言列表当成同一件事。本文没有核对自己的 Meet 账号里实际出现了多少种语言。"
  - q: "开发者接口是正式可用，还是还在预览？要换模型 ID 吗？"
    a: "请并列看两处官方写法，不要合成一个状态。官方博客和 @GoogleAI 把开发者入口写成：在 Google AI Studio、Antigravity 和 Gemini Live API 中预览（preview）。DeepMind 的模型信息表把两款模型的 Status 都写成 General Availability。更新日志写已在 Gemini Live API 上发布，模型 ID 分别是 gemini-4-live 和 gemini-4-live-translate。可以先在 AI Studio 里试用，再决定要不要把现网语音接口的模型 ID 换掉。企业侧 Gemini for business 的 API，官方博客写成 Coming soon，先不要按已经开通来改流程。"
  - q: "按官方单价，10 分钟语音大概要多少钱？"
    a: "以 2026-12-03（北京时间）打开的 Gemini Developer API 定价页为准。Gemini 4 Live 付费档音频输入是每分钟 0.005 美元或每百万 token 3.00 美元，音频输出是每分钟 0.018 美元或每百万 token 12.00 美元，输出价包含思考 token。若假设用户说话 5 分钟、模型回答 5 分钟，只用这两档分钟价相加：5×0.005 + 5×0.018 = 0.115 美元，这是算术示例，不是官方套餐价，也不含文本输入、文本输出、图像或视频输入，以及接地搜索。思考档开到 HIGH 时，思考 token 会计入输出，实际账单可能高于这个分钟价。Gemini 4 Live Translate 的定价页写：按输入和输出音频 token 合计计费，约合每分钟 0.0368 美元；10 分钟按这个合计约数乘是约 0.368 美元。免费档两款都写 Free of charge，但免费档会用于改进产品。下单前再打开定价页核对。"
  - q: "要不要这周把语音客服或会议翻译整线换掉？"
    a: "不要整线换。这次是语音和实时翻译模型的升级，官方自报首包音频更快、翻译等待近乎减半，但 Tau Voice v2 的 79.6%、翻译基准和「Pareto 前沿」都是厂商评测，不是你的接通率或客户听感。开发者接口仍被官方博客写成预览，企业 API 还是即将推出。先拿三份自己的真实脚本，分别在应用、翻译应用（如需要再在已开通的 Meet）和 API 上对照速度、错译和费用，再决定哪一段切流。模型分工的做法，可以参考站点里按任务分工的说明。"
---

2026 年 12 月 2 日，Google 发布了两款 Gemini Audio 模型：Gemini 4 Live 和 Gemini 4 Live Translate。官方博客的日期是 Dec 02, 2026。Sundar Pichai（@sundarpichai）在 2026-12-02T17:14:46Z（北京时间 12 月 3 日 01:14）发帖宣布上线，Google、Google DeepMind 和 Google AI 官方账号随后用同一组事实跟进。The Verge、Ars Technica 也报道了这次发布。

对在用 AI 开会、做客服、做语音助手或要现场口译的人来说，这比再出一个文本旗舰更直接：它改的是「开口要等几秒」和「能不能一边听一边译」。这不等于你要把现有的语音流程整线换掉。先分清两款模型各自干什么、哪些入口今天已经开放、开发者接口还被官方写成预览，以及付费档到底怎么计费。选模型时仍建议 [按任务分工，不要整站换新](/posts/october-ai-model-roles/)。文本侧的 Gemini 4 家族，可以继续看 [Gemini 4 Neon 上线](/posts/gemini-4-neon-guide/) 和 [Gemini 4 Carbon 已开放](/posts/gemini-4-carbon-ga-swarm-guide/)。

## 今天发布的是什么，哪些已经能用

官方博客写：这两款模型建立在 Gemini 3.8 Live 和 Gemini 3.5 Live Translate 之上，用来提供更快、更自然的实时语音和现场翻译。Sundar Pichai 的原文是：Today we’re launching Gemini 4 Live + Gemini 4 Live Translate.

已经能在官方说明里核对的入口如下。这里只采用博客、更新日志和官方账号写明的范围，不以第三方评测或个人帖子补入口。

Gemini 4 Live 从当天起滚动推出：

- 面向所有人：Gemini 应用里的 Gemini Live、Search Live，以及内置 Gemini 的智能眼镜（现已开放预购，12 月 10 日上架）。
- 开发者：在 Antigravity、Google AI Studio 和 Gemini Live API 中预览。自定义语音复制（custom voice replication）只对 Gemini API 的 Tier 3 项目开放。
- 企业：即将通过 API 在 Gemini for business 提供。

Gemini 4 Live Translate 从当天起滚动推出：

- 面向所有人：全球范围内的 Google 翻译应用（Android 和 iOS，可用任意耳机）；智能眼镜上的翻译先在美国和韩国推出；Google Meet 的语音翻译面向符合条件的 Google AI 订阅用户。
- 开发者：通过 Gemini Live API 和 Google AI Studio。
- 企业：即将通过 API 在 Gemini for business 提供；符合条件的 Workspace 订阅用户在 Google Meet 里使用语音翻译，也写的是即将推出。

有两处官方表述需要并列，不要收成一句。官方博客和 @GoogleAI 把开发者入口明确写成 preview。DeepMind 模型信息表把两款模型的 Status 都写成 General Availability，并把 Gemini API、Google AI Studio 等列在 Availability 里；Live Translate 那一行还写了 Gemini for business。企业接口是否已经能在你的控制台里勾选，以产品为准，不要只根据这张表就把「即将推出」改写成「已经开通」。

@GoogleDeepMind 在 2026-12-02T17:14:47Z 的帖子还写：正在 Antigravity、Gemini Live、Search Live、Google 翻译和 Google Meet 中推出，智能眼镜和 Gemini for business 即将到来。和博客相比，眼镜的上架日期以博客的 12 月 10 日为准。

## 两款模型分别干什么，不要混着用

官方把它们写成针对不同实时需求的两款模型，模型 ID 也不一样。

| 项目 | Gemini 4 Live | Gemini 4 Live Translate | 出处 |
| --- | --- | --- | --- |
| 模型 ID | `gemini-4-live` | `gemini-4-live-translate` | 更新日志、定价页 |
| 主要用途 | 低延迟语音对话，可调思考档，处理多步骤任务 | 近实时语音到语音翻译 | 官方博客、DeepMind 模型页 |
| 输入 | 定价页写文本、音频、图像或视频；DeepMind 表写 Text、Image、Video、Audio | 定价页只列出音频；实时翻译文档写只支持音频输入，不支持文本输入 | 定价页、Live translation 文档、DeepMind 表 |
| 输出 | 文本和音频；输出价包含思考 token | 音频（定价页）；DeepMind 表还列了 Text、Audio | 定价页、DeepMind 表 |
| 上下文 | DeepMind 模型表：输入 128k、输出 64k | 同样是输入 128k、输出 64k | DeepMind 模型信息表 |
| 语音库 | 超过 2,000 个预设语音；Tier 3 可做自定义语音复制 | 默认同声复制（instant voice replication）；也可选这 2,000 多个预设语音 | 官方博客、更新日志 |
| 思考档 | 可省略或设为 `MINIMAL`，也可设 `LOW`、`MEDIUM`、`HIGH` | 更新日志未把思考档写进这款模型的发布说明 | 更新日志 |

Gemini 应用里，官方还写 Gemini 4 Live 增加了来自美国、英国、印度、印度尼西亚、韩国和巴西的本地口音，可在应用的语音选择器里切换。不要把应用里的口音选项，和 API 里那 2,000 多个预设语音、Tier 3 的自定义复制当成同一项能力。

自定义语音复制有明确边界。更新日志写：面向 Tier 3 项目，designed voices 不受支持。博客补充：有口头同意核验和安全护栏。Live Translate 一侧，更新日志写：通过 Voices API 创建的语音不受支持；默认同声复制，也可经 `speechConfig` 选用扩展语音库。

实时翻译文档还写了两条限制：只能在初始 `setup` 消息里设置系统指令，会话中途不能改（包括文档里写到的中途更新路径）；输入只有音频。做「先打字、再出口译」的工作流时，不要默认这款翻译模型能直接吃文本。

## 官方延迟和榜单怎么读

这些数字都来自 Google 自己的公告，用来决定要不要试，不是你的通话质量，也不是第三方复测。

关于 Gemini 4 Live，官方博客写：它比 Gemini 3.8 Live 快 3 倍以上，把初始延迟降到 0.39 秒（上一世代超过 1 秒）。Sundar Pichai 写的是 over 3x faster (0.39s TTFA) compared to Gemini 3.8 Live。更新日志补充：省略 `thinking_level` 或设为 `MINIMAL`，即可达到相对 Gemini 3.8 Live 超过 3 倍的 Time to First Audio；设为 `LOW`、`MEDIUM` 或 `HIGH`，用于多步推理和异步工具调用。

官方还写：当请求需要在后台做多步工具调用时，模型会先回应用户，并在并行完成工作的同时把对话进行下去。这是产品设计，不是「所有复杂问题都会在 0.39 秒内给出最终答案」。0.39 秒是官方的首包音频时间，后面的工具调用和思考仍可能继续占用时间，也会产生思考 token。

在高思考档时，官方称 Gemini 4 Live 位于速度和推理质量的 Pareto 前沿，Tau Voice v2 得分为 79.6%，高于 Gemini 3.8 Live 的 65.1%。Sundar Pichai 也写了 79.6% on Tau Voice v2 with high thinking for multi-step tasks。这是厂商评测，不要写成你的语音客服已经达到同样的完成率。

关于 Gemini 4 Live Translate，官方博客写：把初始翻译等待时间几乎减半，从超过 3 秒降到不到 2 秒，覆盖 70 多种语言，并提高整体翻译准确度，还改进了回声抑制。Sundar Pichai 写：supports 70+ languages and nearly halves initial wait times，并点名英语到印地语这类语序差异大的组合。@GoogleDeepMind 写：starts translating in under 2 seconds (roughly half the previous wait)。更新日志写了同一组事实，并补充语言对超过 4,900 对。

博客说他们在 1,500 段语音、12 对语言上，用 FLORAS、ACL 60/60 和 MCIF 做了自动评测，并称 Gemini 4 Live Translate 在所评估的模型里位于翻译质量和延迟的 Pareto 前沿。本文没有从配图里摘未在正文写明的具体分数，也不把「前沿」写成已经超过所有对手。

Search Live 的变化要单独记。博客写：未来几周内全球滚动推出，语音对话会带上实时生成的可视化回复，屏幕上的文字和图像会按问题调整，例如产品对比、本地结果或分步说明，同时仍可继续对话并打开网页链接。这不是「今天打开搜索就一定能看到新画面」。

主动性视频（proactive video）也不是默认给所有 Gemini 应用用户打开的功能。博客写：可在 Google AI Studio 里用开关启用，并在 Gemini Live API 中预览；模型可以分析实时摄像头或屏幕画面，在场景变化时主动开口。Aira 正在和受信任的测试用户、连同人工视觉翻译团队一起测试原型，面向盲人和低视力用户。官方称在 OmniInteract 和 ProactiveVideoQA（WEB 与 EGO 子集）上，Gemini 4 Live 在已报告的、可流式处理的系统分数中领先。这些是官方评测说明，不是你打开摄像头就会得到同样效果。

安全方面，博客写：Gemini 4 Live 和 Gemini 4 Live Translate 的每一路音频流都带有不可察觉的 SynthID 水印，以便检测 AI 生成的语音。细节要看模型卡。水印不代替你在对外录音、客服或配音场景里需要的授权和告知。

## 开发者接口：模型 ID、思考档和会话更新

如果你已经在用 Gemini Live API 做语音代理，这周值得先看三件事：模型字符串、思考档，以及官方新增的会话内更新。

更新日志（2026 年 12 月 2 日）写：Gemini 4 Live 把快速默认对话和更深的后台推理放在同一个端点上。默认要快，就省略 `thinking_level` 或设 `MINIMAL`；要处理多步任务和异步工具，再升到 `LOW`、`MEDIUM` 或 `HIGH`。新能力还包括扩展语音库、Tier 3 的自定义语音复制、Proactive Video、通过 `send_context_update` 在会话中途更新指令和工具，以及升级后的电话 VAD。它还写：token 定价与 Gemini 3.8 Live 一致，付费档速率限制更高。

Gemini 4 Live Translate 的发布说明写：token 定价与 Gemini 3.5 Live Translate 一致，Tier 2 和 Tier 3 的速率限制更高。

Antigravity 里，博客写 Gemini 4 Live 为桌面应用和 CLI 提供原生语音模式，可以头脑风暴、发起多文件任务，并完全免手调试。对话在代理于后台工作时仍保持响应，你可以听进度、中途打断，并口头批准常规步骤；高影响操作仍需要点击。这是官方对 Antigravity 语音模式的描述，不是「所有写进仓库的操作都可以只靠口头批准」。

LiveKit、Agora 和 Stream 被官方点名为可以把低延迟语音代理和现场翻译接到现有电话线路、网页应用和直播流的平台。博客里的合作方评价是客户原话，只说明他们在测、在用，不提高你的及格线。

## 官方单价，以 2026-12-03 打开的定价页为准

本文在 2026-12-03（北京时间）打开 [Gemini Developer API 定价页](https://ai.google.dev/gemini-api/docs/pricing)。价格以美元计。免费档两款模型的输入和输出都写 Free of charge，并写 Used to improve our products 为 Yes；付费档该项为 No。

Gemini 4 Live（`gemini-4-live`）付费档，定价页按每百万 token 列出，同时给了按分钟的约数：

| 项目 | 免费档 | 付费档 |
| --- | --- | --- |
| 输入 | Free of charge | 文本 0.75 美元；音频 3.00 美元或每分钟 0.005 美元；图像或视频 1.00 美元或每分钟 0.002 美元 |
| 输出（含思考 token） | Free of charge | 文本 4.50 美元；音频 12.00 美元或每分钟 0.018 美元 |
| 用 Google 搜索接地 | Supported | 所有 Gemini 3 及更新模型共享：每月 5,000 次免费搜索请求，此后每 1,000 次 14 美元，并受每天 1,500 次上限约束 |

Gemini 4 Live Translate（`gemini-4-live-translate`）付费档只列出音频：

| 项目 | 免费档 | 付费档 |
| --- | --- | --- |
| 输入 | Free of charge | 3.50 美元或每分钟 0.0053 美元（音频） |
| 输出 | Free of charge | 21.00 美元或每分钟 0.0315 美元（音频） |

定价页脚注写：计费基于输入和输出音频 token 的总量，按每秒 25 个 token 计算，约合每分钟 0.0368 美元。0.0053 加 0.0315 正好是 0.0368，这是官方自己给出的合计约数，不是第三方折算。

不要把 Live 的「每分钟 0.005 + 0.018」直接写成「一通电话每分钟 0.023 美元」。只有在用户侧和模型侧都正好各说满一分钟、并且没有额外文本或思考输出时，这两个分钟价加起来才是 0.023 美元。思考档提高后，思考 token 按输出计费，账单会变。也不要把 Live Translate 的 0.0368 美元套到 Gemini 4 Live 上，两款模型的价表不是同一张。

厂商会改价。更新日志说 Live 的 token 定价与 Gemini 3.8 Live 一致、Translate 与 Gemini 3.5 Live Translate 一致，这是 12 月 2 日的发布说明。下单或做预算前，再打开定价页看一次当前数字。控成本的做法，可以参考 [AI 自动化越跑越贵怎么办](/posts/ai-automation-cost-control/)。

## 按官方单价算的一笔试跑账

下面只做乘法，假设和单价都写清楚。这不是报价单，也不能当成月费。

先看 Gemini 4 Live。假设一次 10 分钟的试用通话里，用户说话 5 分钟，模型回答 5 分钟，只计算音频分钟价、不考虑文本和思考：

- 音频输入：5 × 0.005 = 0.025 美元
- 音频输出：5 × 0.018 = 0.090 美元
- 合计：0.115 美元

如果同一通里模型还输出了文本，或你把思考档开到 `HIGH`，输出侧还要加上每百万 token 4.50 美元的文本（含思考）费用。图像或视频输入按每分钟 0.002 美元或每百万 token 1.00 美元另计。接地搜索超出免费额度后，按每 1,000 次 14 美元计。

再看 Gemini 4 Live Translate。若按官方合计约数每分钟 0.0368 美元，10 分钟是 0.368 美元。这已经包含该脚注口径下的输入和输出音频。实际会议里双方说话时长不同，账单仍以 token 用量为准。

免费档适合做第一次听感测试，但定价页写明免费档内容用于改进产品。对外客服、内部会议或有保密要求的通话，先确认你的账号用的是付费档，以及数据是否被用于改进产品。

## 这周可以做的几件事

不要把发布日当成切换日。下面几步都可以在不改主流程的前提下完成。

1. 普通使用：打开 Gemini 应用里的 Gemini Live，用一件你本周真实要做的事试 5 到 10 分钟，例如口述周报提纲、排练客户电话或边看屏幕边让它帮你找下一步。若语音选择器里出现本地口音，可以各听一轮，再决定要不要换。不要假设免费或付费套餐的额度没有变化，以应用内提示为准。
2. 现场翻译：在 Google 翻译应用里接上耳机，用一段你真正会遇到的对话试听，重点听等待时间、专有名词和是否把自身播放的声音再次译回去。需要开会时，先确认自己是否属于博客所写「符合条件的 Google AI 订阅用户」；Workspace 套餐在官方博客里仍是即将推出，不要通知全公司「今天起 Meet 已经全部支持」。会议场景的准备，可以一并看 [会议效率提升实操](/posts/meeting-efficiency-ai-workflow/)。
3. 开发者：在 Google AI Studio 里选用 `gemini-4-live`，先用省略思考档或 `MINIMAL` 跑同一份脚本，再开一次 `HIGH`，对照首句开口速度、工具调用是否说得完，以及账单里的思考 token。翻译任务用 `gemini-4-live-translate`，不要把两款 ID 混在同一个会话配置里。还没到 Tier 3，就先不要把品牌音色方案写进这周的上线清单。
4. 算账：用上一节的官方分钟价，按自己的平均通话时长乘一次，得到试跑预算，再决定要不要把预览接口接到测试线路。不要用厂商榜单上的百分比去外推接通率。
5. 先不要做的事：不要这周把全部语音客服或口译线路切过去；不要为 12 月 10 日才上架的智能眼镜提前改门店流程；不要把 Search Live「未来几周推出」的可视化回复写成已经能在演示里稳定复现；也不要把 Aira 的测试项目当成已经对所有用户开放的无障碍功能。

## 这些说法不要直接当成你的结果

- 0.39 秒和「不到 2 秒」是官方的初始等待时间，不是整段对话或整场会议的平均延迟。
- 79.6% 的 Tau Voice v2、翻译自动评测和主动性视频基准，都是 Google 在公告里报告的数字，评测集和对照方由官方定义。
- 「3 倍以上」「几乎减半」「Pareto 前沿」是厂商自己的比较口径，比较对象是上一世代的 Gemini 语音模型，或官方选出的对照系统。
- 开发者预览、更高的付费档速率限制，以及企业 API「即将推出」，都说明它还不是「所有环境里的默认正式接口」。
- SynthID 能帮助检测 AI 语音，不代替告知义务、版权和客服合规。
- 本文没有在中国区应用商店或大陆网络环境下逐一复核入口。能否打开 Gemini 应用、API 或 Meet，以你所在地区的产品页面为准。

## 常见问题

### 今天在 Gemini 应用里就能用 Gemini 4 Live 吗？

官方博客把「面向所有人」的入口写成：Gemini 应用里的 Gemini Live、Search Live，以及智能眼镜（现已开放预购，12 月 10 日上架）。@GoogleAI 在 2026-12-02T17:16:00Z 的帖子用了同一组口径。这不等于每一个账号、每一个地区的应用里都已经看到新模型，页面有没有入口以产品为准。Search Live 的实时可视化回复，博客写的是未来几周内全球逐步推出，不要按「今天已经全部到位」来安排演示。

### Google Meet 里现在能用 Live Translate 吗？是不是 70 多种语言？

要分开记。官方博客和更新日志把「70 多种语言」写在 Gemini 4 Live Translate 这款模型，以及全球范围内的 Google 翻译应用（Android 和 iOS，可用任意耳机）上。更新日志还写了 4,900 多对语言组合。Google Meet 上，博客写：符合条件的 Google AI 订阅用户现在可以在通话里用更低延迟、更准确的语音翻译；符合条件的 Workspace 订阅用户是 Coming soon。不要把模型能力、翻译应用和 Meet 里已经对你的套餐开放的语言列表当成同一件事。本文没有核对自己的 Meet 账号里实际出现了多少种语言。

### 开发者接口是正式可用，还是还在预览？要换模型 ID 吗？

请并列看两处官方写法，不要合成一个状态。官方博客和 @GoogleAI 把开发者入口写成：在 Google AI Studio、Antigravity 和 Gemini Live API 中预览（preview）。DeepMind 的模型信息表把两款模型的 Status 都写成 General Availability。更新日志写已在 Gemini Live API 上发布，模型 ID 分别是 gemini-4-live 和 gemini-4-live-translate。可以先在 AI Studio 里试用，再决定要不要把现网语音接口的模型 ID 换掉。企业侧 Gemini for business 的 API，官方博客写成 Coming soon，先不要按已经开通来改流程。

### 按官方单价，10 分钟语音大概要多少钱？

以 2026-12-03（北京时间）打开的 Gemini Developer API 定价页为准。Gemini 4 Live 付费档音频输入是每分钟 0.005 美元或每百万 token 3.00 美元，音频输出是每分钟 0.018 美元或每百万 token 12.00 美元，输出价包含思考 token。若假设用户说话 5 分钟、模型回答 5 分钟，只用这两档分钟价相加：5×0.005 + 5×0.018 = 0.115 美元，这是算术示例，不是官方套餐价，也不含文本输入、文本输出、图像或视频输入，以及接地搜索。思考档开到 HIGH 时，思考 token 会计入输出，实际账单可能高于这个分钟价。Gemini 4 Live Translate 的定价页写：按输入和输出音频 token 合计计费，约合每分钟 0.0368 美元；10 分钟按这个合计约数乘是约 0.368 美元。免费档两款都写 Free of charge，但免费档会用于改进产品。下单前再打开定价页核对。

### 要不要这周把语音客服或会议翻译整线换掉？

不要整线换。这次是语音和实时翻译模型的升级，官方自报首包音频更快、翻译等待近乎减半，但 Tau Voice v2 的 79.6%、翻译基准和「Pareto 前沿」都是厂商评测，不是你的接通率或客户听感。开发者接口仍被官方博客写成预览，企业 API 还是即将推出。先拿三份自己的真实脚本，分别在应用、翻译应用（如需要再在已开通的 Meet）和 API 上对照速度、错译和费用，再决定哪一段切流。模型分工的做法，见上文按任务分工的说明。

## 信息来源

- [Introducing Gemini 4 Live and Gemini 4 Live Translate](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)（Google 官方博客，2026-12-02）
- [Sundar Pichai 宣布上线的帖子](https://x.com/sundarpichai/status/2128176058906399018)（2026-12-02T17:14:46Z）
- [Google 官方账号线程](https://x.com/Google/status/2128176089730257358)（2026-12-02T17:14:54Z）
- [Google DeepMind 官方帖](https://x.com/GoogleDeepMind/status/2128176059686248660)（2026-12-02T17:14:46Z）及[后续说明](https://x.com/GoogleDeepMind/status/2128176062198661539)
- [Google AI 关于滚动推出范围的帖子](https://x.com/GoogleAI/status/2128176366466093527)（2026-12-02T17:16:00Z）
- [Gemini API 更新日志](https://ai.google.dev/gemini-api/docs/changelog)（2026-12-02 条）
- [Gemini Developer API 定价页](https://ai.google.dev/gemini-api/docs/pricing)（2026-12-03 北京时间查阅，含 gemini-4-live 与 gemini-4-live-translate）
- [Gemini Audio：Live dialogue](https://deepmind.google/models/gemini-audio/live-dialogue/)（DeepMind 模型页，含 128k / 64k 与 Status）
- [Live translation with Gemini Live API](https://aistudio.google.com/docs/live-api/live-translate)（输入限制与配置说明）
- [The Verge 报道](https://www.theverge.com/tech/1048977/google-gemini-4-live-launch)
- [Ars Technica 报道](https://arstechnica.com/ai/2026/12/google-reveals-gemini-4-live-and-gemini-4-live-translate-with-a-major-speed-boost/)
