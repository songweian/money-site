---
title: "Nano Banana 3 上线：只改图中一个物体，1K 每张 0.0336 美元"
description: "2026年12月8日（美国时间）谷歌发布图像模型 Nano Banana 3：可单独编辑物体、拆分图层、生成透明背景。本文核对入口、API 单价与拆层计费，并给出这周可做的试用步骤。"
pubDate: 2026-12-09T06:30:00+08:00
topic: ai-tools
tags: ["Nano Banana 3", "Gemini", "图像生成", "Google"]
keyword: "Nano Banana 3"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "Nano Banana 3 免费用户能用吗？"
    a: "在 Gemini 应用里能用。Google 的 Gemini 应用博客写，18 岁及以上的所有 Gemini 用户都能使用 Nano Banana 3，但额度因订阅档位而异。Gemini 应用帮助页写，用量按算力计，每 5 小时刷新一次，直到达到每周上限；图片等多媒体请求消耗的用量更多。Google 没有公布免费用户每天能生成几张。API 是另一本账：定价页上 gemini-nano-banana-3 的免费档写的是 Not available，开发者要走付费档。"
  - q: "API 一张图多少钱？拆图层会更贵吗？"
    a: "Gemini Developer API 定价页写，标准档图像输出每百万 token 30 美元，折合 1K 每张 0.0336 美元、2K 每张 0.0504 美元、4K 每张 0.113 美元、8K 每张 0.3402 美元；Batch 档减半。输入另按每百万 token 1.50 美元计。Google Cloud 的透明图文档写，图层拆分会生成多张独立图片，每一层按它的输出分辨率档单独计一张图的费用。拆成 5 层 1K，图像输出就是 5 × 0.0336 = 0.168 美元。"
  - q: "拆出来的图层能直接当设计稿交给客户吗？"
    a: "不要直接交。拆层时被前景物体挡住的背景，是模型按上下文补出来的，不是原图里真实存在的像素。商业素材交付前，要人工检查补全区域、物体边缘和画面文字。所有生成或编辑过的图片都带有不可察觉的 SynthID 水印和 C2PA 内容凭证，但水印不代替素材授权。"
  - q: "已经在用 Nano Banana 2.1，要不要马上换？"
    a: "不用整条流程换掉。Google Cloud 博客写，Nano Banana 3 在 Gemini for business 的 API 上与 Nano Banana 2.1 同价（1K 每张 0.034 美元，是页面上的约数）。价格一样，差别在能力：透明背景、拆层、分层 SVG、8K。先挑一件你现在要返工的事，比如抠图或只改海报标题，用同一张素材各跑一次，对照返工时间和账单再决定哪类任务换。"
  - q: "分层 SVG 能多轮接着改吗？"
    a: "不能。Gemini API 图像生成文档写，generation_config.image_config.task 设为 svg_layering 时只支持单轮，不支持用 previous_interaction_id 串多轮，也不支持 Google 搜索等工具。要在对话里反复修改，先用普通图像输出改到满意，最后一轮再考虑导出 SVG。"
---

美国时间 2026 年 12 月 8 日，Google 发布新一代图像生成与编辑模型 Nano Banana 3。Google 博客当天的文章标题是「Introducing Nano Banana 3」，称它是 Google「最好、最精确的图像模型」。X 上 @GeminiApp 在 2026-12-08 17:36 UTC 转发了发布帖，换成北京时间是 12 月 9 日 01:36。Google DeepMind 负责人 Demis Hassabis 在 18:38 UTC（北京时间 02:38）发帖：「Nano Banana 3 is here - our best image model yet!!」

对做海报、商品图、社媒配图和幻灯片的人，这次值得看的不是「又出了一个生图模型」，而是它改的是哪一步。以前用 AI 改图，最常见的麻烦是只想换一个标题、改一处颜色，结果人物、背景、排版跟着一起变，只能重新抽卡。Nano Banana 3 把重点放在「只改一处」和「拆成能接着编辑的文件」上。

当天能核对的有三件事。

第一，可以只改图里的一个物体。Google 博客写，点一下、随手画一笔或用文字描述，模型就能找出这个物体的像素边界，只改它，画面其余部分保持不变。

第二，可以把一张平图拆成图层，也能直接生成透明背景。Google 博客写，可以按提示词把一张平图拆成背景、物体和文字等图层，并补全每一层原本被挡住的部分。透明背景适合做贴纸、图标和素材，也能把现有图片里的主体抠出来。

第三，价格可以按张算。Gemini Developer API 定价页写，标准档 1K 每张 0.0336 美元、2K 每张 0.0504 美元、4K 每张 0.113 美元、8K 每张 0.3402 美元。Google Cloud 博客写，它在 Gemini for business 的 API 上与上一代 Nano Banana 2.1 同价（1K 每张 0.034 美元）。

已经在用别的模型做图的，不必整站换掉，按任务分工的做法见 [按任务分工，不要整站换新](/posts/october-ai-model-roles/)。做视频素材是另一条线，见 [HappyWan 上线：45 秒一次出片](/posts/happywan-video-guide/)。

## 这次发布了什么

Google 博客把新增能力列成几项：点选或提示词锁定单个物体、把平图拆成图层、用 HEX 色号改色或报字体名改文字样式、生成透明背景，以及在 API 或 Google Flow 里导出分层 SVG。SVG 里的文字是可编辑的，可以改写、改样式、挪位置，不用再调一次模型。博客还写，阴影会随物体移动，标签能贴合曲面，倒影会随背景变化。

改进的部分包括：多轮编辑时保持构图一致、角色和产品在不同场景里保持可辨认、文字渲染和图片内文字翻译、原生 1K 和 2K 输出并可放大到 4K 和 8K、用多张参考图保持统一风格。

Gemini 应用同时换了生图界面。Gemini 应用博客写，新增了模板和风格画廊；一次提示最多生成 4 张图，Google AI Pro 和 Ultra 订阅用户最多 10 张；可以上传参考图或保存常用颜色和字体，做成自定义风格，之后在提示词里用 @风格名 调用，也可以把风格分享给别人。编辑器可以微调、重绘、改尺寸或擦除，并能识别画布上的单个物体，只改选中的部分。

Google Flow 这一侧，Google Labs 博客写，Flow 里的 Nano Banana 3 支持最多 14 张参考图，可以生成、下载并放大透明背景的 PNG，可以把主体、背景和文字拆成图层；新的图像编辑器支持批量编辑最多 5 张图；另有 8 个新的 Flow Tools，用于拆层、提取干净的矢量 SVG 和复杂文字处理。新编辑器和 Flow Tools 只在网页版提供，更高级的能力留给 Google AI Pro 和 Ultra 订阅用户。

| 能核对的事 | 怎么写才不会串 | 出处 |
| --- | --- | --- |
| 发布时间 | 美国时间 2026-12-08；@GeminiApp 转发发布帖在 17:36 UTC，即北京时间 12-09 01:36 | Google 博客；X @GeminiApp |
| 单物体编辑 | 点选、涂抹或文字描述锁定一个物体，其余部分不变 | Google 博客 |
| 图层拆分 | 平图拆成背景、物体、文字等图层，补全被挡住的部分 | Google 博客 |
| 透明背景 | 原生支持透明背景，可做贴纸、图标，可抠主体 | Google 博客 |
| 分层 SVG | API 或 Google Flow 可导出，文字可编辑 | Google 博客 |
| 分辨率 | 原生 1K、2K，可放大到 4K、8K | Google 博客；Flow 博客 |
| 一次出几张 | Gemini 应用一次最多 4 张，Pro 和 Ultra 最多 10 张 | Gemini 应用博客 |
| API 单价 | 标准档 1K 0.0336、2K 0.0504、4K 0.113、8K 0.3402 美元/张；Batch 减半 | Gemini Developer API 定价页 |

## 哪些入口已经能用

Google 博客写，从当天开始全球推送，分四类：

- 所有人：Gemini 应用、Google 搜索、Gemini Notebook。Google AI Pro、Ultra 或 AI Pro for Education 订阅用户还可以在 Google Pics 以及 Google 文档、幻灯片和云端硬盘里用。
- 创意和设计人员：Google Flow，以及 Adobe、Comfy、Figma Weave 等第三方创意工具。
- 开发者：Google Antigravity、Gemini API 付费档；Google AI Studio 需要付费 API key，或者是 Google AI Pro、Ultra 订阅用户。
- 企业：Gemini for business 的 API；部分 Google Workspace Business 和 Enterprise 订阅在 Google Pics 以及文档、幻灯片、云端硬盘里推送；还有 Google Ads。

博客页脚注明：部分产品仅向 18 岁及以上用户开放。Gemini 应用博客也写，18 岁及以上的所有 Gemini 用户都能使用 Nano Banana 3，额度因订阅而异。

API 的模型 ID 是 gemini-nano-banana-3。定价页写，它的免费档是 Not available，也就是说 API 没有免费额度。Gemini 应用里免费用户能用，和 API 没有免费档，是两本账。Gemini 应用帮助页写，用量按算力计，综合提示词复杂度、所用模型和功能、对话长度，每 5 小时刷新一次，直到达到每周上限；图片、音乐、视频这类多媒体请求消耗的用量更多。Google 没有公布免费用户每天能生成几张图，本文不补。额度怎么核对，可以参考 [免费 AI 工具怎么挑](/posts/free-ai-tool-limits/)。

## 价格怎么算

下面的单价来自 Gemini Developer API 定价页，页面会改，改预算前再打开一次。

| 输出分辨率 | 标准档 | Batch 档 |
| --- | --- | --- |
| 1K（1024×1024） | 0.0336 美元/张 | 0.0168 美元/张 |
| 2K（2048×2048） | 0.0504 美元/张 | 0.0252 美元/张 |
| 4K | 0.113 美元/张 | 0.0567 美元/张 |
| 8K | 0.3402 美元/张 | 0.1701 美元/张 |

定价页的算法是：图像输出每百万 token 30 美元（Batch 15 美元）；1K 输出图消耗 1,120 个 token，2K 1,680 个，4K 3,780 个，8K 11,340 个。输入每百万 token 1.50 美元，文本、图像、视频输入都在这一档。上面的每张价只含图像输出，不含输入和搜索增强。

按这组单价做乘法，举三个例子：

- 100 张 1K 标准档：100 × 0.0336 = 3.36 美元。同样 100 张走 Batch：1.68 美元。
- 100 张 2K 标准档：100 × 0.0504 = 5.04 美元。
- 10 张 8K 标准档：10 × 0.3402 = 3.402 美元，约等于 100 张 1K 的价钱。8K 是这一代新增的档位，网页配图和社媒图通常用不到。

拆图层要单独算。Google Cloud 的透明图与图层文档写：图层拆分会生成多张独立图片，每一层按它的输出分辨率档单独计一张图的费用。所以：

- 一次拆出 5 层、都是 1K：5 × 0.0336 = 0.168 美元。
- 一次拆出 5 层、都是 2K：5 × 0.0504 = 0.252 美元。

层数不是固定的。Gemini API 图像生成文档写，一次请求可以把一张图拆成 3 到 6 个对齐的全画布 PNG 图层。Google Cloud 文档写，通常是 1 张不透明的补全背景，加上 3 到 6 张透明前景。两处口径不完全一样，预算时按你实际拿到的层数乘单价，不要写死一个层数。

分层 SVG 的计费，定价页写，按标准的文本和图像输出 token 费率，没有单独的价格档。

## 对运营、市场和电商小团队意味着什么

**海报和社媒图只改一处。** 客户说「标题换一下，别的别动」，以前常常要重新生成整张图再挑。现在可以选中标题区域只改文字，或者用 HEX 色号只改某个物体的颜色。Google 博客举的例子是换海报标题而不破坏版式、移动产品时光线自动调整。这是官方说法，本文没有独立实测。验收时把改前改后两张图并排看：标题以外的字、人物的脸、背景的位置有没有变。

**电商商品图和抠图。** 透明背景适合做商品抠图、贴纸和图标。Google 博客写，可以把现有图片里的主体抠出来。对已经有产品照片的店铺，这意味着可以先试「把产品从原图里抠出来放到透明底」，再放进详情页或广告模板。边缘（毛发、玻璃、半透明包装）是否干净，要自己看。

**品牌风格统一。** Gemini 应用可以把参考图、颜色和字体存成自定义风格，用 @风格名 调用。小团队可以先存一个品牌风格，让一周的社媒图用同一个风格生成，减少每张图都重新描述风格的时间。Flow 支持最多 14 张参考图。

**多语言素材。** Google 博客写，可以把现有图片里的文字翻译成其他语言。做海外市场的图，可以先试同一张海报出不同语言版本，再人工核对译文和排版。

**独立开发者接 API。** 模型 ID 是 gemini-nano-banana-3。原生透明背景要在 v1beta 版本的 API 里把 response_format 的 background 设为 transparent，并用 PNG 输出；文档写，transparent 配 JPEG 会返回 400 错误。分层 SVG 用 generation_config.image_config.task 设为 svg_layering，只支持单轮。复杂的多层拆分和 4K、8K 输出可能需要几分钟，文档建议把客户端超时设为 300 秒以上。Google Cloud 开发者指南写，已有的 generateContent 集成仍然可以用 gemini-nano-banana-3。

## 这周可以做的五步

样本只用你有权使用的产品图、品牌素材和已经授权的人物照片。结果先当试验记录，不要直接投进广告账户。

1. 选一个你已经能登录的入口，确认用的是 Nano Banana 3：Gemini 应用、Google Flow、Google AI Studio，或 API 模型 gemini-nano-banana-3。账号里没有这个名字，就先停在这一步。
2. 挑一件你现在要返工的事，比如「只改海报标题」或「把产品抠成透明底」。用同一张素材，分别在你现在的工具和 Nano Banana 3 上做一次。
3. 并排看结果，记下三件事：要改的地方改对了没有，不该动的地方有没有变，人工还要返工几分钟。
4. 算账。API 按输出分辨率乘单价，拆图层按实际层数乘单价。Gemini 应用里按你账号的用量提示看，不要假设免费就没有上限。
5. 只决定一类任务换不换。抠图效果好就只把抠图换过去，其他任务先不动。这样下次再比，才知道差别来自哪里。

可以记一张空表：

| 日期 | 入口 | 任务 | 分辨率 | 输出张数/层数 | 估算费用 | 返工分钟 | 是否采纳 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 填当天 | Gemini 应用 / Flow / API | 只改标题 / 抠图 / 拆层 | 1K / 2K / 4K / 8K | 填数字 | 张数乘单价 | 填分钟 | 是或否 |

## 常见问题

### Nano Banana 3 免费用户能用吗？

在 Gemini 应用里能用。Google 的 Gemini 应用博客写，18 岁及以上的所有 Gemini 用户都能使用 Nano Banana 3，但额度因订阅档位而异。Gemini 应用帮助页写，用量按算力计，每 5 小时刷新一次，直到达到每周上限；图片等多媒体请求消耗的用量更多。Google 没有公布免费用户每天能生成几张。API 是另一本账：定价页上 gemini-nano-banana-3 的免费档写的是 Not available，开发者要走付费档。

### API 一张图多少钱？拆图层会更贵吗？

Gemini Developer API 定价页写，标准档图像输出每百万 token 30 美元，折合 1K 每张 0.0336 美元、2K 每张 0.0504 美元、4K 每张 0.113 美元、8K 每张 0.3402 美元；Batch 档减半。输入另按每百万 token 1.50 美元计。Google Cloud 的透明图文档写，图层拆分会生成多张独立图片，每一层按它的输出分辨率档单独计一张图的费用。拆成 5 层 1K，图像输出就是 5 × 0.0336 = 0.168 美元。

### 拆出来的图层能直接当设计稿交给客户吗？

不要直接交。拆层时被前景物体挡住的背景，是模型按上下文补出来的，不是原图里真实存在的像素。商业素材交付前，要人工检查补全区域、物体边缘和画面文字。所有生成或编辑过的图片都带有不可察觉的 SynthID 水印和 C2PA 内容凭证，但水印不代替素材授权。

### 已经在用 Nano Banana 2.1，要不要马上换？

不用整条流程换掉。Google Cloud 博客写，Nano Banana 3 在 Gemini for business 的 API 上与 Nano Banana 2.1 同价（1K 每张 0.034 美元，是页面上的约数）。价格一样，差别在能力：透明背景、拆层、分层 SVG、8K。先挑一件你现在要返工的事，比如抠图或只改海报标题，用同一张素材各跑一次，对照返工时间和账单再决定哪类任务换。

### 分层 SVG 能多轮接着改吗？

不能。Gemini API 图像生成文档写，generation_config.image_config.task 设为 svg_layering 时只支持单轮，不支持用 previous_interaction_id 串多轮，也不支持 Google 搜索等工具。要在对话里反复修改，先用普通图像输出改到满意，最后一轮再考虑导出 SVG。

## 信息来源

- Google 博客，2026-12-08：[Introducing Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)。单物体编辑、图层拆分、HEX 色号与字体、透明背景、分层 SVG、分辨率、推送入口、SynthID 与 C2PA，以这篇为准。
- Google 博客（Gemini 应用），2026-12-08：[Nano Banana 3 brings new image tools to Gemini](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)。一次最多 4 张、Pro 和 Ultra 最多 10 张、自定义风格、18 岁及以上可用，以这篇为准。
- Google Labs 博客，2026-12-08：[Bringing Nano Banana 3 to Google Flow](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/)。最多 14 张参考图、批量编辑最多 5 张、8 个 Flow Tools、编辑器仅网页版，以这篇为准。
- Google Cloud 博客，2026-12-08：[Announcing Nano Banana 3](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3)。与 Nano Banana 2.1 同价（1K 每张 0.034 美元），以这篇为准。
- Google Cloud 开发者指南，2026-12-08：[Developer's guide to Nano Banana 3](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3)。generateContent 仍可用，以这篇为准。
- Gemini Developer API 定价页：[Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing)。各分辨率每张价、Batch 半价、免费档 Not available、SVG 按标准费率，以该页为准。
- Gemini API 图像生成文档：[Nano Banana image generation](https://aistudio.google.com/docs/image-generation)。3 到 6 层拆分、透明背景设置、SVG 单轮限制，以该页为准。
- Google Cloud 文档：[Generate transparent images and layers with Gemini](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images)。每一层单独计费、通常 1 张背景加 3 到 6 张前景，以该页为准。
- Gemini 应用帮助页：[Gemini Apps limits & feature availability](https://support.google.com/gemini/answer/16275805?hl=en)。用量按算力计、每 5 小时刷新、每周上限，以该页为准。
- X，@GeminiApp，2026-12-08 17:36 UTC：[转发发布帖](https://x.com/GeminiApp/status/2130355741794189455)。
- X，Demis Hassabis，2026-12-08 18:38 UTC：[Nano Banana 3 is here](https://x.com/demishassabis/status/2130371548532167164)。

官方页面没有写出的免费用户每日张数、各入口的按钮名称，本文没有补。费用例子里的乘法只用上述官方单价；5 层是举例用的层数，不是固定值。
