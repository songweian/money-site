---
title: "OpenAI Skydive 上线 Mac：用语音实时操作电脑，Pro 额度能用多久"
description: "2026年12月14日 OpenAI 发布 Skydive，在 ChatGPT Mac 桌面版里用语音或文字实时指挥电脑操作，官方称比原有电脑操作快 10 倍以上。本文核对开放范围、各套餐每周可用时长、停止方法和第一次试用步骤。"
pubDate: 2026-12-15T06:30:00+08:00
topic: ai-tools
tags: ["OpenAI", "Skydive", "ChatGPT", "电脑操作智能体"]
keyword: "OpenAI Skydive"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "我的 ChatGPT 账号现在能用 Skydive 吗？"
    a: "要看套餐、地区和设备。OpenAI 官方写，Skydive 从 2026 年 12 月 14 日起在 macOS 的 ChatGPT 桌面版里推出，面向欧洲经济区、英国和瑞士以外的所有 Pro 用户，以及全球所有 Business Premium 用户。帮助中心写，Pro 指 Pro 100、Pro 200 和 Pro 500；Business 里被分配了 Premium 席位的成员，在 ChatGPT 可用的所有地区都能用，包括欧洲经济区、英国和瑞士。帮助中心和文档都写明是逐步推送，合资格的账号也可能暂时看不到。Windows 版官方只说会尽快推出，没有给日期。官方点名的套餐里没有 Free、Go 和 Plus。"
  - q: "Skydive 会额外收费吗？额度能用多久？"
    a: "官方没有给 Skydive 单独定价。官方写，Skydive 在执行操作或处于聆听状态时，会从你现有的 ChatGPT 和 Codex 用量额度里扣。如果把全部额度都用在 Skydive 上，官方给出的每周可用时长是：Pro 100 每周 5 小时，Pro 200 每周 10 小时，Pro 500 默认速度每周 25 小时，Pro 500 最快速度每周 2.7 小时，Business Premium 每周 5 小时。帮助中心写，后台聆听即使你不说话也会计入用量。"
  - q: "Skydive 会不会不经确认就发出消息或删掉文件？"
    a: "官方写，在发送消息或永久删除文件等某些操作之前，Skydive 会请你复核，并暂停几秒。帮助中心提醒，要看清 Skydive 在做什么，尤其是在它发送消息或分享敏感信息之前。这是产品设计说明，不是对每一次操作的独立测试结论。第一次使用时，建议先在不含客户资料的文件上试，并确认暂停和停止按钮确实可用。"
  - q: "Skydive 会保存我的屏幕画面和语音吗？"
    a: "官方写，Skydive 应用里的屏幕图像、视频和麦克风音频不会被存储或保留。帮助中心写，OpenAI 不保留 Skydive 应用的任何视频或音频数据，也不用 Skydive 应用的任何数据训练模型。官方同时写，如果安全检查标记了问题，可能会保留你对 Skydive 说或输入的内容的文字记录、屏幕内容的文字摘要，以及 Skydive 操作的记录。如果 Skydive 打开了 ChatGPT 或 Codex 里的对话，帮助中心写，那段对话仍按普通 ChatGPT 的训练设置处理。"
  - q: "怎么马上停下来？"
    a: "官方写，可以点屏幕上的停止按钮、连按两次 Escape 键，或者用开始会话的同一个快捷键，随时立即停止并退出 Skydive。帮助中心补充，如果文本框里有闪烁的光标，改用停止按钮，因为这时按 Escape 可能清掉你的草稿；连按两次 Escape 要在 1 秒内完成。文档写，移动鼠标或在别的应用里开始输入可以接手控制，Skydive 会优先响应用户的操作。"
---

美国时间 2026 年 12 月 14 日，OpenAI 发布 Skydive。官方博客「Meet Skydive」把它称为一种新的电脑交互方式：你用说话或打字告诉它想做什么，它就在你的 Mac 上实时点击、输入和切换应用。X 上 @OpenAI 在 2026-12-14 19:24 UTC 发帖宣布，换成北京时间是 12 月 15 日 03:24。TechCrunch、The Verge 和 9to5Mac 当天跟进报道，确认这是 ChatGPT Mac 桌面版里的新功能，上线时使用 GPT-6.1 Terra 模型。

它和三天前发布的 GPT-6.3 Astra 不是一回事。GPT-6.3 Astra 是模型，我们写在 [GPT-6.3 Astra 发布说明](/posts/gpt-6-3-astra-guide/)里；Skydive 是一个产品界面，把语音、实时屏幕画面和电脑操作合在一起。对每天在电脑上处理表格、文档、设计和后台的人，这次值得看的不是「能用嘴操作电脑」这句宣传，而是三件能核对的事：你的套餐和地区能不能用，额度会被消耗多快，以及它操作出错时你能不能及时叫停。

## 发生了什么：四个可以分开看的变化

**第一，电脑操作从「看截图」改成「看实时画面」。** 官方写，过去的电脑操作是一个循环：模型请求截一张屏，截图发给模型，操作之后再请求新的截图。Skydive 改为把整个桌面的实时视频流送给模型，模型在操作进行中也能持续看到屏幕。用语音时，你的声音直接以音频流的形式进入模型。OpenAI 说，为了提速，它把电脑操作的实现从头重写了一遍，包括推理系统和连接模型与电脑的软件。

**第二，速度是这次的主打。** 官方写，Skydive 的速度比 ChatGPT 现有的电脑操作能力快 10 倍以上。为了衡量动作速度，OpenAI 测试了模型看到新信息并根据所见点击的速度：与同一个模型在现有 ChatGPT 电脑操作里的表现（GPT-6.1 Terra 的 Fast 档）相比，Skydive 默认档的响应时间快 17 倍，最快档快 26 倍。在衡量 AI 完成桌面软件任务的 OSWorld 2.1 基准上，准确率与同一个模型（GPT-6.1 Terra）在现有电脑操作里相近，但 Skydive 每个任务约 2 分钟，之前约 11 分钟，也就是快了 5 倍以上；官方给出的人类中位用时是每个任务 1.6 小时。这些都是 OpenAI 自己公布的测试结果。

**第三，它会在你的屏幕上「画」给你看。** 官方写，Skydive 可以在屏幕上方叠加图形，告诉你它在做什么，画简单的示意图，或者在你一起工作时给应用做标注。官方举的例子是，你可以让 Skydive 教你在修图软件里使用图层蒙版，它会圈出你该点的位置。它也可以用屏幕上的文字回复你。官方写，它常常在你还没说完整段需求时，就开始做第一步。

**第四，开放范围有限。** 官方写，Skydive 当天开始在 macOS 的 ChatGPT 桌面版里推出，面向欧洲经济区、英国和瑞士以外的所有 Pro 用户，以及全球所有 Business Premium 用户；这些地区的 Pro 用户和 Windows 版会尽快跟上。@OpenAIDevs 同一天发帖说，Skydive 在 macOS 的 ChatGPT 和 Codex 桌面版里推出。帮助中心写，这是逐步推送，合资格的账号也可能还没拿到。

## 额度和价格：没有单独收费，但很耗用量

官方没有公布 Skydive 的单独价格，而是写明它会从你现有的 ChatGPT 和 Codex 用量额度里扣。官方给出了一组「如果把全部额度都用在 Skydive 上」的时长：

| 套餐与速度 | 全部额度用于 Skydive 时的每周时长 |
| --- | --- |
| Pro 100 | 5 小时/周 |
| Pro 200 | 10 小时/周 |
| Pro 500（默认速度） | 25 小时/周 |
| Pro 500（最快速度） | 2.7 小时/周 |
| Business Premium | 5 小时/周 |

读这张表要注意三点。一是这是上限口径，意思是额度全部花在 Skydive 上，而不是额外送你这些时间。帮助中心写，Skydive 与 ChatGPT Work 和 Codex 共用套餐包含的用量；如果在 Work 或 Codex 里用完了额度，Skydive 也就到了上限。二是最快速度很贵。Pro 500 用默认速度每周 25 小时，切到最快速度只剩每周 2.7 小时，大约是前者的九分之一。文档写，默认速度在 Pro 100、Pro 200 和 Pro 500 上都可用，最快速度只在 Pro 500 上可用。三是聆听也算钱。帮助中心写，用量从你输入或 Skydive 开始聆听时算起，后台聆听即使你不说话也计入用量；文档建议不用时点波形图标停止聆听。

帮助中心还说明了提醒方式。Skydive 在连接时检查一次用量，之后大约每分钟检查一次。第一次发现你已用掉 5 小时或每周额度的 50% 或以上时，它会暂停任务、停止聆听，并问你是否继续。TechCrunch 的报道也提到 Skydive 运行起来相当消耗算力，并认为它更适合在有限的时段里集中使用。

## 为什么重要：电脑操作从「交代任务」变成「边看边指挥」

过去的电脑操作智能体，更多是你交代一个任务，等它在后台做完再看结果。Skydive 强调的是实时：你看着它做，随时插话改方向。文档的说法是，ChatGPT 以前能替你做事，有了 Skydive，它能和你一起做事。

这对效率的意义在于，很多重复操作卡在「知道要做什么，但要一步步点」。如果它真能按官方的速度工作，整理表格格式、在不熟悉的后台里找设置、测试本地构建这类操作，可以边说边改。但速度也带来新的风险：操作越快，出错时留给你反应的时间越短。所以 OpenAI 专门为 Skydive 重做了安全系统。官方写，安全防护能实时检查 Skydive 将要说或做的事，发现不安全时可以拦截回复或在操作发生前停下。TechCrunch 援引 OpenAI 安全工程师的说法，这套方法分两阶段：先用一个探测模型内部状态的检查器标记可能的问题，再由第二个推理系统复核。

官方也写了限制：Skydive 和你一样，要等应用和网站响应。页面加载慢、应用渲染预览慢，都会限制它的速度；有些应用本身也会限制操作速度。

## 对用 AI 干活的人，具体意味着什么

**运营和市场。** 官方和帮助中心举的例子包括调整幻灯片里的图表、整理日历、设置表格格式。做日报、改提案、批量调整素材的人，可以先用它做「教我怎么做」的事：让它圈出按钮位置，自己动手。帮助中心举的例子是，问「在哪里打开深色模式」，它可以指给你看；再说「帮我打开」，它才会自己去点。

**独立开发者。** @OpenAIDevs 建议的用法包括让它翻查云控制台、测试本地构建、操作不熟悉的工具。开发者更需要注意权限：Skydive 能看到屏幕上的内容，也能点击和输入。第一次试用时，不要在打开着密钥、生产环境后台或客户数据的屏幕上让它自由操作。

**中小企业主和团队管理员。** Business 里只有 Premium 席位能用，而且和 Work、Codex 共用额度。给团队开通之前，先确认哪些席位是 Premium，再想清楚同事把额度用在 Skydive 上，会不会挤占原本给 Codex 的用量。官方没有说明 Business 管理员能否单独关闭 Skydive。

**依赖无障碍操作的人。** OpenAI 在发布页放了一段视频，Danny Kurtzman 和 Steve Way 用 Skydive 通过语音操作电脑。TechCrunch 报道，视频里 Kurtzman 用语音通过 Skydive 操作视频剪辑软件。对双手操作不便的人，这是一个值得关注的方向，但目前只在 Mac 上、只对付费的 Pro 和 Business Premium 开放。

**隐私方面。** 官方写，Skydive 应用里的图像、视频和音频不会被存储或保留；帮助中心写，不用 Skydive 应用的任何数据训练模型。但官方也写，如果安全检查标记了问题，可能会保留文字记录、屏幕内容的文字摘要和操作记录。屏幕上如果有敏感信息，这一点要考虑进去。

## 第一次试用可以这样做

只在你有权操作的电脑和文件上使用。开始前，关闭或移开含有密码、密钥、客户资料的窗口。

1. 确认资格。看自己是不是 Pro 100、Pro 200、Pro 500，或 Business 的 Premium 席位；Pro 用户还要看自己是否在欧洲经济区、英国或瑞士。目前需要 Mac。
2. 更新应用。把 Mac 上的 ChatGPT 桌面版更新到最新版本。帮助中心写，如果合资格却在侧边栏看不到 Skydive，先确认版本最新、登录的是 Pro 账号或有 Premium 席位的 Business 工作区；仍然没有，可能是推送还没到你的账号。
3. 完成授权。在侧边栏底部选择 Skydive，按提示允许屏幕录制，再在「辅助功能」或「设备控制和数据访问」里允许它点击和输入。想用语音，再允许麦克风；只打字可以跳过。
4. 先调慢一点。帮助中心写，Skydive 设置里的动作速度（Action speed）可以选 Deliberate 放慢点击和输入，默认是 Balanced。第一次试用建议放慢，方便跟上它的操作。
5. 选一件低风险的小事。比如在一份表格副本里调整格式，或者让它告诉你某个设置在哪里。先用「教我」的方式，再让它动手。
6. 记住停止方法：停止按钮、1 秒内连按两次 Escape、或开始会话的快捷键（帮助中心写默认是 Control + Space）。文本框里有光标时，用停止按钮。
7. 记下用量。开始前和结束后各看一次用量，或者留意 Skydive 弹出的用量百分比提示，判断这类任务值不值得占用额度。

可以记一张空表：

| 日期 | 套餐 | 速度档 | 任务 | 自己做用时 | Skydive 用时 | 返工分钟 | 用量变化 | 是否需要叫停 | 是否继续用 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 填当天 | 填套餐名 | 默认 / 最快 | 填任务 | 填分钟 | 填分钟 | 填分钟 | 填百分比 | 是 / 否 | 是 / 否 |

如果你在比较不同的 AI 效率工具，可以接着看 [2026 年值得入手的 AI 效率工具](/posts/best-ai-productivity-tools/)。如果你想先弄清楚各家套餐的额度限制，可以看 [免费 AI 工具的额度怎么看](/posts/free-ai-tool-limits/)。

## 常见问题

### 我的 ChatGPT 账号现在能用 Skydive 吗？

要看套餐、地区和设备。OpenAI 官方写，Skydive 从 2026 年 12 月 14 日起在 macOS 的 ChatGPT 桌面版里推出，面向欧洲经济区、英国和瑞士以外的所有 Pro 用户，以及全球所有 Business Premium 用户。帮助中心写，Pro 指 Pro 100、Pro 200 和 Pro 500；Business 里被分配了 Premium 席位的成员，在 ChatGPT 可用的所有地区都能用，包括欧洲经济区、英国和瑞士。帮助中心和文档都写明是逐步推送，合资格的账号也可能暂时看不到。Windows 版官方只说会尽快推出，没有给日期。官方点名的套餐里没有 Free、Go 和 Plus。

### Skydive 会额外收费吗？额度能用多久？

官方没有给 Skydive 单独定价。官方写，Skydive 在执行操作或处于聆听状态时，会从你现有的 ChatGPT 和 Codex 用量额度里扣。如果把全部额度都用在 Skydive 上，官方给出的每周可用时长是：Pro 100 每周 5 小时，Pro 200 每周 10 小时，Pro 500 默认速度每周 25 小时，Pro 500 最快速度每周 2.7 小时，Business Premium 每周 5 小时。帮助中心写，后台聆听即使你不说话也会计入用量。

### Skydive 会不会不经确认就发出消息或删掉文件？

官方写，在发送消息或永久删除文件等某些操作之前，Skydive 会请你复核，并暂停几秒。帮助中心提醒，要看清 Skydive 在做什么，尤其是在它发送消息或分享敏感信息之前。这是产品设计说明，不是对每一次操作的独立测试结论。第一次使用时，建议先在不含客户资料的文件上试，并确认暂停和停止按钮确实可用。

### Skydive 会保存我的屏幕画面和语音吗？

官方写，Skydive 应用里的屏幕图像、视频和麦克风音频不会被存储或保留。帮助中心写，OpenAI 不保留 Skydive 应用的任何视频或音频数据，也不用 Skydive 应用的任何数据训练模型。官方同时写，如果安全检查标记了问题，可能会保留你对 Skydive 说或输入的内容的文字记录、屏幕内容的文字摘要，以及 Skydive 操作的记录。如果 Skydive 打开了 ChatGPT 或 Codex 里的对话，帮助中心写，那段对话仍按普通 ChatGPT 的训练设置处理。

### 怎么马上停下来？

官方写，可以点屏幕上的停止按钮、连按两次 Escape 键，或者用开始会话的同一个快捷键，随时立即停止并退出 Skydive。帮助中心补充，如果文本框里有闪烁的光标，改用停止按钮，因为这时按 Escape 可能清掉你的草稿；连按两次 Escape 要在 1 秒内完成。文档写，移动鼠标或在别的应用里开始输入可以接手控制，Skydive 会优先响应用户的操作。

## 信息来源

- OpenAI 官方博客，2026-12-14：[Meet Skydive](https://openai.com/index/meet-skydive/)。产品定位、10 倍以上提速、17 倍和 26 倍响应时间、OSWorld 2.1 每任务约 2 分钟对约 11 分钟、开放范围、各套餐每周时长、停止方式、数据保留与安全说明，以这篇为准。
- OpenAI 帮助中心：[Using Skydive on your Mac](https://help.openai.com/en/articles/20001745)。Pro 100/200/500 与 Business Premium 席位的资格、设置与权限步骤、快捷键、停止方法的补充说明、动作速度、用量计算与 50% 暂停提醒、数据与训练说明，以这篇为准。
- ChatGPT Learn：[Skydive](https://learn.chatgpt.com/docs/features/skydive)。套餐与速度档、逐步推送、打断与接手、设置项，以这篇为准。
- X，@OpenAI，2026-12-14 19:24 UTC：[Skydive 发布帖](https://x.com/OpenAI/status/2132557293476823050)。
- X，@OpenAIDevs，2026-12-14 19:31 UTC：[ChatGPT 和 Codex 桌面版推出 Skydive](https://x.com/OpenAIDevs/status/2132559152346231000)。
- TechCrunch，Tim Fernholz，2026-12-14 11:38 PST：[OpenAI's Skydive offers high-speed voice-controlled computer use](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/)。
- The Verge，Emma Roth，2026-12-14 19:00 UTC：[OpenAI claims ChatGPT will use your computer faster than you can with Skydive](https://www.theverge.com/ai-artificial-intelligence/1055846/openai-skydive-chatgpt-computer-use)。
- 9to5Mac，Zac Hall，2026-12-14 11:33 PT：[OpenAI launches Skydive, a new way to control your Mac by voice with ChatGPT](https://9to5mac.com/2026/12/14/openai-launches-skydive-a-new-way-to-control-your-mac-by-voice-with-chatgpt/)。

官方没有写出的内容，本文没有补：Windows 版和欧洲经济区、英国、瑞士 Pro 用户的具体上线日期，Free、Go、Plus 是否以及何时可用，Skydive 的单独价格，Business 管理员能否单独关闭 Skydive。速度和基准数据来自 OpenAI 公布的测试，不是本站复测。
