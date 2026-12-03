---
title: "OpenAI 与 SpaceX 新协议：Grok Build 继续提供 GPT-6"
description: "2026年12月2日，OpenAI 与 SpaceX 达成新协议，Grok Build（原 Cursor）将继续提供 OpenAI 模型，并扩大 Astra 开放范围。本文核对官方口径、套餐门槛和计费。"
pubDate: 2026-12-03T18:00:00+08:00
topic: ai-tools
tags: ["OpenAI", "Grok Build", "Cursor", "GPT-6.2"]
keyword: "Grok Build OpenAI 模型"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "这次协议是不是保证以后都不会再断供？签了多久？"
    a: "官方没有公布协议期限，也没有写「永久开放」。OpenAI 12 月 2 日的更新只说达成了新协议，模型继续在 Grok Build 里可用，并扩大 Astra 的开放范围；路透社和 TechCrunch 都写明，双方没有披露商业条款。现在能核对的，是官方宣布继续提供，以及你自己账号里模型列表是否已经出现对应选项。不要把「新协议」理解成已经写进合同年限的供应保证。"
  - q: "我用的是 Free 或 Plus，现在能直接选 Astra 和 Sol 吗？"
    a: "按 2026-12-03（北京时间）打开的 Grok Build 官方文档，不能。Free 和 Plus 都写明第三方模型不可用；Plus 只包含 Grok Build 自己的模型（Grok 4.7、Grok 4.6、Grok 4.5 和 Composer 2.5）。第三方模型要 Premium 及以上，或文档列出的旧版 Pro、Pro+、Ultra 等套餐，并且在 The X Subscription 上从预付费额度扣款，而不是从套餐自带的每周用量池里扣。打开应用后如果看不到这些模型，先核对套餐，不要当成故障。"
  - q: "这次协议有没有改 Astra、Sol 在 Grok Build 里的单价？"
    a: "12 月 2 日的官方公告和双方的 X 帖都没有公布新的价格表，也没有说因此调价。下面的数字来自 2026-12-03（北京时间）打开的模型页，只能当作当天文档上的标价，不是这次协议附带的新价。标准档每百万 token：GPT-6.2 Astra 输入 8 美元、输出 40 美元；GPT-6.2 Sol 输入 2 美元、输出 10 美元。Fast 模式和超过 272k 的长上下文会再乘档位，区域或仅美国节点还要再高 10%。下单前请再打开模型页核对。"
  - q: "OpenAI 说的「扩大 Astra 开放范围」，是不是只指 Grok Build？"
    a: "不要合成一句话。OpenAI 官方更新写了两件事：新协议让 OpenAI 模型继续在 Grok Build（原 Cursor）里可用，以及 will expand access to Astra models to more developers and businesses。后一句没有在同一段里限定只发生在 Grok Build 内，也没有列出新增的产品、地区或套餐名单。Grok Build 官方账号 @build 的表述更具体：OpenAI 模型现在可在 Grok Build 中使用，包括整个 GPT 6 家族（Astra、Sol 6.2）。以各家原文为准，不要把「扩大开放」理解成所有 OpenAI 产品、所有地区、所有套餐都已同时放开 Astra。"
  - q: "要不要这周把团队默认模型全部改成 Astra？"
    a: "不要整线切换。这次首先解决的是「还能不能在这个编辑器里继续用 OpenAI 模型」，不是一次免费升级，也不是官方对所有任务的默认推荐。Astra 和 Sol 都是第三方模型，不计入套餐自带用量，Premium 及以上从预付费额度扣款，单价明显高于自带的 Grok 和 Composer。先在一个不紧急的仓库里试几个真实任务，对照质量、速度和账单，再决定哪一类任务值得交给它们。模型怎么分工，可以参考站点里对 GPT-6.2 Astra 和 Sol 的说明。"
---

2026 年 12 月 2 日，OpenAI 在官网文章《Our decision on Cursor following its acquisition by SpaceX》里加了一条更新：已经与 SpaceX 达成新协议，OpenAI 的模型将继续在 Grok Build（原 Cursor）中可用，并扩大 Astra 对更多开发者和企业的开放范围。官方同时写，协议对模型及其输出的使用加了更强的保护，并提到 OpenAI 自身安全措施的改进和持续投入。

同一时段，两边的官方账号也在 X 上发布了对应说明。Grok Build（@build）在 2026-12-02 23:46:02 UTC（上海时间 12 月 3 日 07:46）写道：OpenAI 模型现在可在 Grok Build 中使用，包括整个 GPT 6 家族（原文为 Astra、Sol 6.2），并强调会继续支持多种第三方模型，让用户自己选。OpenAI 官方账号（@OpenAI）在 23:49:08 UTC（上海时间 07:49）说，OpenAI 与 SpaceX 的团队达成了新协议，把包括 Astra 在内的 OpenAI 模型带到 @Build（原 Cursor），并称双方在技术上也取得了重要进展，以便模型继续留在开发者每天使用的工具里。路透社当天报道核实了「新协议、模型继续可用、扩大 Astra 开放、未披露商业条款」这些要点；TechCrunch 在 2026 年 12 月 2 日 18:10（太平洋时间，上海时间 12 月 3 日 10:10）的报道里，直接引用了 OpenAI 官网更新中的原句。

这不是一次新模型发布，而是一个很多独立开发者和小团队已经每天在用的编程工具，把「OpenAI 模型会不会被切断」这件事，从临时延期推进到了新的协议。对读者来说，先要分清三件事：官方宣布继续提供；你的套餐能不能选这些模型；选了之后账单怎么算。更名本身、以及 12 月 7 日起要把 @Cursor 改成 @Build 的事项，我们在 [Cursor 已改名 Grok Build](/posts/cursor-grok-build-guide/) 里已经写过，本文不再展开。

## 12 月 2 日官方更新了什么

先按原文记下已经写明的范围，不把两边的措辞合成一句更满的话。

OpenAI 官网 12 月 2 日的更新写了两层意思。第一层是供应：新协议让 OpenAI 模型继续在 Grok Build 里可用。第二层是范围：will expand access to Astra models to more developers and businesses。后一句没有在同一段里列出新增了哪些产品、哪些地区、哪些套餐，也没有写生效时刻表。它可以被读成「在 Grok Build 里把 Astra 开给更多人」，也可以读成「在更多开发者和企业场景里扩大 Astra」，官方没有在这条更新里给一份清单。

@build 的表述更贴近产品界面：OpenAI 模型现在可在 Grok Build 中使用，并点名整个 GPT 6 家族（Astra、Sol 6.2）。它同样没有写价格、套餐门槛或开始时间，只说「will now be available」。Grok Build 文档里对应的模型页，用的名称是 GPT-6.2 Astra 和 GPT-6.2 Sol，模型 ID 分别是 `gpt-6.2-astra` 和 `gpt-6.2-sol`。写进内部文档时，建议同时保留 @build 的原名和文档中的模型 ID，避免和 ChatGPT、API 里的名称对不上。

双方都没有公布财务条款、协议期限，也没有解释「更强的保护」和「重要的技术进展」具体指什么。路透社和 TechCrunch 都明确写了：商业条款未披露。没有写进这些来源的截止日期、折扣或强制迁移步骤，本文也不编造。

## 这和 8 月那次「准备断供」是什么关系

要理解这次更新为什么重要，需要回到同一篇官网文章更早的两段说明。它们不是 12 月 2 日才首次出现的。

2026 年 8 月 28 日，OpenAI 在这篇文章里写：已通知 SpaceX，打算结束向 Cursor 提供 OpenAI 模型的合同，拟定切断日期是 2026 年 11 月 12 日，并称这是合同允许的最长通知期。当时给出的理由是：基于与埃隆·马斯克旗下公司在合同履约上的既往经验，OpenAI 无法确信 SpaceX 会按服务条款使用其技术。文章还写，Cursor 的定制协议在控制权变更后，给了 OpenAI 一个有限的取消窗口；同时，随着能力提升，OpenAI 也对即将推出的 Astra 如何被使用负有新的责任。按当时的说法，OpenAI 打算在最晚可取消的时点结束合同，并且不向 Cursor 提供后续模型。

2026 年 11 月 12 日，同一页又加了一条更新：已临时延长 Cursor 对 OpenAI 模型的访问，使之超过 11 月 12 日，并说后续有进展再更新。也就是说，11 月 12 日并没有按原计划切断，但当时也没有公布新的截止日期。

12 月 2 日这条，不再是第二次延期，而是一份新协议。路透社的报道也采用了这一判断：它推翻了此前逐步结束供应的计划，并提到在宣布新协议之前，OpenAI 已把访问临时延长到了 11 月的截止日期之后。对每天在这个编辑器里调用 OpenAI 模型的人来说，此前几个月真正不确定的，不是应用会不会突然消失，而是模型列表里的 OpenAI 选项还能留多久。

## 「现在可用」对你的套餐意味着什么

「可用」不等于「含在你现在的套餐用量里」，也不等于所有档位都能看到这些模型。12 月 2 日的公告没有写套餐和价格；下面这些门槛，来自 2026 年 12 月 3 日（北京时间）打开的 Grok Build 官方文档《Models & pricing》以及 GPT-6.2 Astra、GPT-6.2 Sol 的模型页。厂商会改文档，下单或做预算前请再打开原页核对一次。

按当天的套餐表：Free 和 Plus 都写明第三方模型不可用。Plus 可以使用 Grok Build 自己的模型（Grok 4.7、Grok 4.6、Grok 4.5 和 Composer 2.5），但没有第三方模型，也不能用自己的 API 密钥。Premium、Super、Ultra 可以使用第三方模型，按 API 目录价从预付费额度扣款。Teams 和 Enterprise 同样可以使用第三方模型，按 API 目录价计费，并且在符合条件的模型上还要加收 Grok Build Token Rate。文档也写了旧版套餐：Pro、Pro+、Ultra，以及 Teams 的 Standard、Premium 席位仍然有效，它们使用两套按月用量池，并采用按需用量；在这些旧套餐上，GPT-6.2 Astra 和 Sol 从 Other Models 池里扣。

两份模型页都写得很清楚：GPT-6.2 Astra 和 GPT-6.2 Sol 是第三方模型，不计入套餐自带用量。在 The X Subscription 上，费用从预付费额度扣除；在旧套餐上，从 Other Models 池扣除。帮助文档还写：付费套餐的自带用量是一个每周刷新的池，在 Grok 和 Grok Build 之间共享，但第三方模型不在这个池里。所以，即便你已经付了 Premium，选 Astra 或 Sol 也不会「先把这周自带额度用完再另算」，而是走另一本预付费账。

Teams 和 Enterprise 还要多看一笔费用。官方《Grok Build token rate》页写明：在 The X Subscription 上，这类账号对符合条件的第三方模型请求，要在模型 API 价之外，再付每百万 token 0.25 美元的 Grok Build Token Rate，适用范围包括输入、输出、缓存 token，以及使用你自己 API 密钥的用量。个人套餐不收这项。自带模型、Cost 模式，以及「每一档的 cache-read 价都低于每百万 token 0.10 美元」的第三方模型可以豁免。以当天打开的模型页来看，GPT-6.2 Astra 的 cache-read 是 0.4 / 0.8 / 1.6 美元，GPT-6.2 Sol 是 0.1 / 0.2 / 0.4 美元，都无法满足「每一档都低于 0.10 美元」。因此在 Teams / Enterprise 上，这两款模型很可能仍要加收 Token Rate。最终以你账号里的账单和官方说明为准。

## 官方单价怎么读，先算一笔试跑账

所有价格都是每百万 token，且来自 2026-12-03（北京时间）打开的模型页，不是 12 月 2 日公告里的数字。公告本身没有附价目表。

标准档：GPT-6.2 Astra 输入 8 美元、缓存写入 10 美元、缓存读取 0.4 美元、输出 40 美元；GPT-6.2 Sol 输入 2 美元、缓存写入 2.5 美元、缓存读取 0.1 美元、输出 10 美元。文档还列出了 Fast 模式和超过 272k 输入的长上下文档。Fast 模式在标准上下文和长上下文里，都按对应档位的 2 倍计算优先处理；超过 272k 的长上下文（最高 1M）按标准输入、缓存写入、缓存读取的 2 倍和输出的 1.5 倍计费，Fast 模式下用同样的倍率乘在 Fast 价上。缓存写入按未缓存输入价的 1.25 倍计。全球节点用上述价格；区域或仅美国节点再高 10%。

用标准档做一道算术题，方便建立数量级，它不是官方套餐价，也不包含 Fast、长上下文、区域加价、缓存和 Teams / Enterprise 的 Token Rate。假设一次代理任务大约用了 10 万输入 token、1 万输出 token：Astra 是 0.1×8 + 0.01×40 = 1.20 美元；Sol 是 0.1×2 + 0.01×10 = 0.30 美元。如果一天做 20 次类似任务，只按这两项相加，Astra 大约 24 美元，Sol 大约 6 美元。思考档开得更高、上下文更长，或打开 Fast 时，实际账单会明显高于这个示例。控制费用的做法，可以参考 [AI 自动化越跑越贵怎么办](/posts/ai-automation-cost-control/)。官方文档里也写了支出上限和告警，值得在试跑前先看一眼设置。

两款模型的标准上下文窗口都是 272k，长上下文最高 1M，并支持图像输入和可调的推理强度（`low`、`medium` 默认、`high`、`xhigh`、`max`）。这些是文档中的能力说明，不是你的仓库里已经测过的速度或正确率。关于这两款模型在 ChatGPT Work、Codex 和 API 里怎么用、普通聊天里能不能直接选，我们在 [GPT-6.2 Astra 和 Sol 来了](/posts/gpt-6-2-astra-sol-guide/) 里另有说明，不要和 Grok Build 编辑器里的第三方模型入口混成同一张账单。

## 为什么这对用 AI 干活的人重要

对已经把日常改代码、查报错、写提交说明放在这个编辑器里的人来说，过去三个多月最大的风险不是改名，而是模型供应随时可能被合同打断。8 月的通知给出了 11 月 12 日这个日期，11 月 12 日又改成临时延长、没有新的公开截止日。很多人只能一边继续用，一边准备备选模型。12 月 2 日的新协议，至少把「会不会被切断」从公开的不确定状态，推进到了「官方宣布继续提供」。

这仍然不是「以后都不用担心」的承诺。协议期限没公布，保护条款没展开，Astra「对更多开发者和企业开放」也没有一份对照表。但它对日常工作的含义很具体：如果你的套餐本来就能选第三方模型，现在应先确认 GPT-6.2 Astra 和 Sol 是否已经出现在模型列表里，并弄清它们走的是预付费额度，而不是每周自带用量。如果你用的是 Plus，这次协议不会突然把 Astra 加进你的套餐；要用不需要等到「再等放量」，而是要先看是否升级到 Premium 及以上。

对小团队更实际的，是不要把「又能用了」理解成「应该全部切过去」。Grok Build 自己的模型仍然计入每周用量池，单价和使用方式都不同；Claude、Gemini 等其他第三方模型也还在。官方账号自己就写了：会继续支持多种第三方模型，让你自己选。更稳妥的做法，是继续按任务选模型，而不是因为供应不确定性暂时缓解，就在一周内改掉全团队的默认项。

## 这周可以做的五件事

第一，打开你现在的 Grok Build（原 Cursor）桌面应用，在模型列表里查找 GPT-6.2 Astra、GPT-6.2 Sol，或文档中的模型 ID。能看到，就记下来它们出现在哪一栏、是否标明第三方或预付费；看不到，先核对套餐和文档，而不是急着重装或换账号。

第二，先对套餐再对模型。Free 和 Plus 按当天文档用不了这些第三方模型。Premium 及以上可以，但费用从预付费额度走。旧版 Pro、Pro+、Ultra 则走 Other Models 池。不要用「我已经付费了」来推断「Astra 会从这周自带额度里扣」。

第三，如果打算在真实项目里用 Astra 或 Sol，先设好预付费余额和支出上限，再拿一个不紧急、可验收的小任务试跑，然后到编辑器设置或 grok.com/dashboard 的 Usage 里对一下实际扣费。上面的 1.20 美元和 0.30 美元只是算术示例，你的一次会话可能差出好几倍。

第四，团队管理员打开 Team Settings 里的模型权限，明确哪些人可以选 Astra 和 Sol，并单独评估 Token Rate。文档写明，自己挑选符合条件的第三方模型，或在 Balance、Intelligence 路由到这类模型时，都可能产生这笔每百万 token 0.25 美元的附加费。需要节省时，优先用自带模型、Cost 模式，或文档中符合豁免条件的模型。

第五，12 月 7 日前，仍要把 Slack、GitHub、Linear、Jira 等处的 @Cursor 改成 @Build，这一项与本次协议是两件事，详见 [Cursor 已改名 Grok Build](/posts/cursor-grok-build-guide/)。不要因为模型供应暂时稳住，就把迁移清单或备用工具丢掉；协议没有写期限，保留一个可切换的备选方案仍然必要。

## 这些说法不要直接当成已经敲定的结果

不要把「新协议」读成永久供应，也不要把「扩大 Astra 开放」读成所有 OpenAI 产品、所有地区、所有套餐已经同时放开。不要假设 Plus 用户今天就能在列表里看到 Astra，也不要假设选了 Astra 会先消耗每周自带额度。不要把本文里的单价和例题当成 12 月 2 日公告附带的新价或官方套餐包，它们只是 12 月 3 日文档上的标价和算术演示。商业条款、协议期限、「更强的保护」和「重要的技术进展」的细节，官方都还没有公布，也就没有办法在这里写成可执行的合规清单。

## 信息来源

- [Our decision on Cursor following its acquisition by SpaceX](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)（OpenAI 官网，文首日期 2026-08-28；文中含 2026-11-12 与 2026-12-02 更新）
- [Grok Build 官方账号宣布 OpenAI 模型可用的帖子](https://x.com/build/status/2128274521883054094)（@build，2026-12-02T23:46:02Z）
- [OpenAI 官方账号宣布新协议的帖子](https://x.com/OpenAI/status/2128275305320399293)（@OpenAI，2026-12-02T23:49:08Z）
- [OpenAI reverses plan to cut SpaceX-owned Grok Build access to its models](https://www.investing.com/news/stock-market-news/openai-reverses-plan-to-cut-spacexowned-grok-build-access-to-its-models-5063024)（路透社稿，Investing.com 转载，2026-12-02）
- [OpenAI reverses Cursor cutoff after new deal with SpaceX](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/)（TechCrunch，2026-12-02 18:10 PT）
- [Models & pricing](https://docs.grok.com/build/agents-window/models-and-pricing)（Grok Build 官方文档，2026-12-03 北京时间查阅）
- [GPT-6.2 Astra](https://docs.grok.com/build/agents-window/models/gpt-6-2-astra)（模型页，含单价与上下文，2026-12-03 北京时间查阅）
- [GPT-6.2 Sol](https://docs.grok.com/build/agents-window/models/gpt-6-2-sol)（模型页，含单价与上下文，2026-12-03 北京时间查阅）
- [Grok Build token rate](https://docs.grok.com/x-subscription/cursor-token-rate)（Teams / Enterprise 附加费率，2026-12-03 北京时间查阅）
- [Available models](https://docs.grok.com/build/agents-window/help/models-and-usage/available-models)（套餐与模型切换说明，2026-12-03 北京时间查阅）
