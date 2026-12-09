---
title: "Gemini 智能体进入 Workspace：全球分批开放，minis 仍是预览"
description: "2026年12月9日谷歌把面向企业的 Gemini 智能体分批推向全球，并放进 Gmail、Docs 等 Workspace 应用。本文核对哪些套餐先拿到、minis 预览范围、Claude 与 OpenAI 模型安排，以及小团队这周怎么试。"
pubDate: 2026-12-10T06:30:00+08:00
topic: ai-tools
tags: ["Gemini 智能体", "Google Workspace", "minis", "AI 办公"]
keyword: "Gemini 智能体 Workspace"
author: "AI 效能实验室"
draft: false
aiGenerated: false
faq:
  - q: "我的 Google 账号今天就能用上 Gemini 智能体吗？"
    a: "不一定。Google Workspace 博客写，从当天起，Gemini 智能体逐步推送给 Google Workspace Business Standard 和 Business Plus 的新自助客户，应用内和网页、移动端的独立智能体都能用；Business Starter 的客户只能用网页和移动端的独立智能体。已有的合资格 Business 和 Enterprise 客户会在接下来几周分批进入，也可以加入 Gemini Beta 计划争取更快开通，Beta 从 Plus 套餐开始。这次初始推送不包括 Enterprise Starter、Google Workspace for Education 和个人 Google One 账号。"
  - q: "minis 和个人的 Gemini 智能体有什么区别？"
    a: "Gemini 智能体覆盖你在 Workspace 里的整体工作。minis 是针对某一项职能、角色或持续项目的专用智能体。个人 mini 在你自己的 Workspace 身份下工作，只能用你授权的工具和文件，没有你的明确批准不能对外发信。团队 mini 有自己的已验证 Workspace 账号、邮箱（形如 name@agents.yourcompany.com）、Drive、日历和云端电脑，新建时对你的私人数据零访问，要像新同事一样由你分享文件夹、转发邮件或拉进 Chat。Workspace 博客写，minis 从团队 mini 开始以预览形式推出，个人 mini 以及团队 mini 在 Chat、Docs 和邮件里的多人协作，会在随后几周分批跟上。"
  - q: "现在就能在 Gemini 智能体里选 OpenAI 的模型吗？"
    a: "还不能按「今天已上线」来理解。Sundar Pichai 的博客写，管理员今天可以另外打开 Anthropic 的 Claude Opus 5.5 和 Claude Sonnet 5.5；OpenAI 模型将于下周以预览形式进入该智能体。Google 没有公布下周具体是哪一天，也没有说明会开放哪些 OpenAI 模型、怎么计价。"
  - q: "智能体会不会不经确认就把邮件发出去？"
    a: "官方举的跨公司约会议例子里，Gemini 会起草对外邮件，停在确认环节，你审阅后点批准，邮件才以你的名义发出。之后它跟踪回复、找大家都方便的时间，发送日历邀请前还会再确认一次。Workspace 博客也写，Gmail 和 Google Chat 是编排和确认的界面，对外动作要先批准。这是产品设计说明，不是对每一次操作的独立测试结论。上线后仍建议你自己走一遍：看确认按钮在不在、草稿内容对不对。"
  - q: "小团队要不要为了这件事换掉现在的办公工具？"
    a: "不要整套换。这次变化是把一个能跨应用执行多步骤任务的智能体，分批放进 Workspace，并预览专用的 minis。已有客户多数还要等几周。先确认自己的套餐和账号里有没有入口，再挑一件每周都重复、而且发出去之前本来就要人看一眼的事，比如整理供应商邮件或起草客户回复，对照原来的做法看省了多少时间。没有入口，就先记下套餐限制，不要为了预览功能改流程。"
---

美国时间 2026 年 12 月 9 日，Google 和 Alphabet 首席执行官 Sundar Pichai 在官方博客发文，标题是「Bringing the Gemini agent to businesses everywhere」。文章写，面向企业的 Gemini 智能体从当天起在网页和移动端向全球扩展，并直接进入 Google Workspace，包括 Gmail 的 AI Inbox。X 上 @sundarpichai 在 2026-12-09 16:54 UTC 发帖：「we start rolling it out globally today」，换成北京时间是 12 月 10 日 00:54。@Google 在 17:44 UTC（北京时间 01:44）发帖，说正在把 Gemini 智能体的全球访问扩展到 Google Workspace 和企业工具，并带上名为 minis 的专用智能体、更多模型选择和管理控制台。

这不是 10 月那次发布的重复。Google Cloud 博客写，两个月前在 Gemini at Work 上，Google 把 Gemini 智能体作为「一个通用的工作智能体」介绍给部分客户。这次的变化是访问范围和落点：从早期客户，扩到不同规模的组织；从单独的智能体体验，放进大家每天打开的 Gmail、Docs、Sheets、Slides 和 Chat。VentureBeat 的说法是，Google 把它从私下预览推进到分阶段的全球推送。IT之家 12 月 9 日 22:08（北京时间）也报道了这次全球推出，并提到智能体可以调用谷歌、Anthropic 的模型，OpenAI 模型从下周起以预览形式提供。

对用 AI 处理邮件、表格、方案和日程的人，值得看的不是「又一个智能体名字」，而是三件能核对的事：你的套餐在不在第一批，智能体能不能跨应用把一件事做完，以及对外发送前有没有人点确认。

## 发生了什么：三件可以分开看的变化

**第一，智能体被放进 Workspace 应用。** Workspace 博客写，你给 Gemini 一个目标，而不是一步步的操作说明，它在你已经在用的应用里完成跨应用的多步骤工作。Gmail 的 AI Inbox 会找出需要你注意的事，一次点击就能把多步骤工作交给 Gemini，例如起草回复、把数据写进 Sheets、在你允许的情况下协调日程。Pichai 的博客还写，它连接 Jira、Microsoft 365、Salesforce、ServiceNow 和 Slack 等系统。

官方举的例子很具体。一封重要客户邮件在会前到达时，AI Inbox 把它放到顶部，一次点击让 Gemini 从 Drive 取出最新时间线，准备一封结合上下文的回复，给你审阅后再发。也可以让它把一个月的供应商邮件线程整理成 Sheets 预算表，或把两周的项目线程整理成 Slides 高管摘要。

**第二，推出名为 minis 的专用协作智能体，目前是预览。** Pichai 写，很多团队工作是重复的，minis 可以处理入职、每周销售管道报告、发布准备这类事，不需要写自定义代码。个人 minis 是个人工作流的延伸；团队 minis 处理跨同事、跨系统的持续协调。两者都有自己的身份，团队 minis 还有自己的 Workspace 账号。

Workspace 博客把安全边界写得更清楚。你的 Gemini 智能体和个人 minis 在你个人的 Workspace 身份下工作。个人 mini 只访问你授权的工具和文件，没有你的明确批准，不能对外发信。团队 mini 是给一组人用的同事型智能体，有自己的已验证 Workspace 账号、邮箱、Drive、日历和云端电脑。新建的团队 mini 对你的私人数据是零访问。你要像带新同事一样，分享指定的 Drive 文件夹、转发相关邮件，或邀请它进入 Chat。团队 mini 的邮箱形式写成 name@agents.yourcompany.com。

推出节奏不要混在一起。Workspace 博客写，minis 从团队 minis 开始以预览形式推出；个人 minis，以及团队 minis 在 Chat、Docs 和邮件里的多人协作，会在随后几周分批跟上。Google Cloud 博客写，个人和团队 minis 现在处于预览，并将在接下来 10 天内推出。两篇都没有说所有企业账号当天就能创建 minis。Workspace 博客还写，企业组织里，用户创建团队 minis 的能力默认关闭，管理员可以只对特定群组打开。

**第三，管理员可以在同一个智能体里加入别家的闭源模型。** Pichai 写，除了 Gemini 4 系列，管理员今天可以另外加入 Anthropic 的 Claude Opus 5.5 和 Claude Sonnet 5.5；OpenAI 模型将于下周以预览形式进入 Gemini 智能体。上线之后，Google 称 Google Cloud 将是唯一在同一个企业 AI 平台里提供这三家领先闭源前沿模型的超大规模云厂商。这是 Google 自己的判断。Google Cloud 博客补充，智能体针对 Gemini 4 Neon 优化，并在 Gemini 4 Argon 和 Gemini 4 Hydrogen 之间动态路由：常规、量大的步骤走更快、更便宜的模型，复杂的综合任务走前沿推理模型。外部模型由管理员选择加入。

Google 没有在这三篇博客里给出 Gemini 智能体的美元单价，也没有说明加入 Claude 之后账单怎么拆。IT之家转述的定价是：企业可以按量付费，或购买包含一定 AI 用量的订阅，用量可以在员工之间共享，并给个人和团队设上限。没有具体金额，本文不补。

## 谁先拿到：新客户和老客户不是同一批

这件事最容易被标题带偏。「全球开放」不等于你登录就有。Workspace 博客在「Getting started」里把范围写死了：

| 客户类型 | 官方怎么写 | 对你意味着什么 |
| --- | --- | --- |
| 新的自助客户，Business Standard、Business Plus | 从当天起逐步推送；Workspace 应用内，以及网页和移动端的独立智能体 | 新开通这两个套餐的，才是第一批里写明的对象 |
| Business Starter | 从当天起逐步推送，但只限网页和移动端的独立智能体 | 不要假设 Gmail、Docs 里面已经有同样的入口 |
| 已有的合资格 Business、Enterprise 客户 | 接下来几周分批进入；也可加入 Gemini Beta，争取更快访问，Beta 从 Plus 套餐开始 | 老客户多数不是当天全量 |
| Enterprise Starter、教育版、个人 Google One | 这次初始推送不包括 | 个人账号先不要按企业智能体来规划 |

独立的 Gemini 智能体体验，官方写的是在网页和移动端逐步推出，原生桌面应用随后跟上。Cloud 博客说，从小企业到全球企业的组织都可以获得全球访问，并提到新的 Google Workspace Business 客户可以把 Gemini 智能体直接用在 Workspace 应用里，不必另外部署或加购。它还提到，使用其他办公套件的团队可以在线注册 Team Standard（含最多 5 个席位的 30 天免费试用）或 Team Premium（用量为前者的 5 倍）。这些是 Google Cloud 对企业智能体自助方案的说法，和 Workspace 博客里的 Business Standard、Business Plus、Business Starter 不是同一张套餐表。下单前以你账号里的管理后台和结账页为准。

所以，中小企业主这周最该做的核对只有一句：看自己是新客户还是老客户，是 Business Standard、Business Plus，还是 Starter、教育版或个人账号。套餐对不上，后面的功能介绍都还用不上。

## 为什么重要：从「帮我写一段」变成「把这件事交出去」

Pichai 写，无论是企业，还是 10 亿 Gemini 应用用户，需求正在从「希望 Gemini 知道事情」转向「希望 Gemini 把事情做完」。Workspace 博客把此前的办公 AI 概括成两类：应用里的副驾驶，适合起草一段或调整一张幻灯片；以及孤立的聊天工具，协作时要把草稿导出来，上下文容易断。Gemini 智能体想做的是，在同一个协作界面里，按目标跨应用执行。

这个说法对运营和市场同事有实际差别。以前常见的用法是：在聊天窗口里让模型写一封回复，复制回 Gmail，再自己核对附件和收件人。官方描述的路径是：在 AI Inbox 里点一下，让智能体去 Drive 找时间线，把回复草稿放好，你批准后才发出。少的是来回复制，不是少掉审核。

跨公司约会议的例子把确认环节写进了流程。你说：「安排下周的客户来访，还是原来那组人，再加上新的供应商联系人。」Gemini 从过往邮件和会议里找出相关的人，起草对外联络，停在确认处。你审阅草稿并批准后，邮件以你的名义发出。它再跟踪回复、找共同时间，发送日历邀请前再确认一次。

对小团队，这意味着可以把「起草」和「发出」拆开。适合交给智能体的，是查找、汇总、起草。必须留在人手里的，是对外发出、改承诺、动客户日程。官方还写，代码执行和网页浏览在隔离的临时沙箱里运行，对外工具流量经过 agent gateway 做检查和审计。这些是架构说明，不能代替你自己的权限设置。

团队 mini 的身份设计，是另一件和效率有关、也和权限有关的事。它有自己的邮箱和账号，可以在 Chat 里被 @，起草清单、分诊问题、在线程里交付文件。在 Google Docs 里，你可以高亮一段文字，在评论里 @ 团队 mini，看它提出修改建议并在页边回复，改动记在版本历史里。好处是团队能看见它做了什么。风险是，如果有人图省事，把过大的文件夹共享给它，它看到的范围就跟着变大。官方强调新建时零访问，是为了让共享成为一次明确的动作。

模型选择对采购的意义，要等价格说清楚。今天管理员可以打开的是 Claude Opus 5.5 和 Claude Sonnet 5.5。OpenAI 还在「下周预览」。如果你的团队已经分别买了多家模型，这件事的方向是：以后可能在一个管理台里决定哪个任务用哪个模型。但 Google 没公布第三方模型在这个智能体里的计价，也没公布路由规则能不能由用户关掉。现在不宜据此重签合同。

Google 还给出一组自己的数据：默认启用 Knowledge Catalog 的预览里，智能体回答接近原来的 4 倍准确，延迟最多降低 33%，token 用量最多减少 75%。Cloud 博客写明这是 Google 自己的基准测试。可以当作他们想证明「接上业务目录以后更准、更省」，不能当成你的表格也会快这么多。

## 对用 AI 干活的人，具体意味着什么

**中小企业主。** 如果你用的是 Google Workspace Business，先分清新购和已有订阅。新的自助 Business Standard、Business Plus 客户，官方说从当天起逐步获得应用内和独立智能体。已有客户看接下来几周，或评估要不要进 Beta。个人 Google One 不在这次初始推送里。不要因为看到「全球」两个字，就让同事今天改掉原来的邮件流程。

**运营和市场。** 最贴近的场景是收件箱和材料汇总：客户邮件到达后准备回复草稿，把供应商往来收成预算表，把项目线程收成汇报幻灯片。这些都是官方举例，适合拿来做对照试验。验收标准不要写成「AI 很聪明」，而要写成：草稿能不能直接改两句就发，汇总有没有漏掉关键邮件，人工还要补多少分钟。

**独立开发者和要接系统的人。** 智能体通过原生集成和 MCP，连接 Jira、Microsoft 365、SharePoint、Teams、Salesforce、ServiceNow、Slack 等。Cloud 博客说，首批企业目录把 MCP 连接器和经过 Google 审核的合作伙伴技能放在一起，合作伙伴包括 Adobe、Airtable、Atlassian、Box、GitHub、HubSpot、Slack、Stripe 等。连接器多，不等于你的租户已经授权。接之前先看管理员是否允许该连接，以及团队 mini 被分享了哪些数据。

**关心额度的人。** 这次官方没有公布一次任务消耗多少额度，也没有公布智能体和原来 Workspace 里的 Gemini 是否共用同一份额度。Cloud 博客只说管理员可以在统一控制台里查看用量和花费。控制台地址写成 gemini.admin.google.com。没有数字，就不要估算「能省一半订阅费」。

还有一个容易忽略的限制。Workspace 博客写，受监管组织需要的额外数据驻留和合规控制，会在 2027 年初逐步推出。如果你的客户合同对数据驻留有要求，这件事比「能不能让智能体写回复」更先决定你能不能开。

## 这周可以做的五步

只使用你有权处理的邮件、文档和客户资料。试验结果先留在内部，不要把智能体起草的对外邮件直接发出去。

1. 打开 Google Workspace 管理后台或账单页，记下套餐名称：Business Standard、Business Plus、Business Starter、Enterprise，还是教育版、个人 Google One。对照上一节的表格，判断你是第一批、接下来几周，还是这次不包括。
2. 在 Gmail、Docs 和网页版独立入口里找有没有 Gemini 智能体。找不到，就停在记录套餐，不要改流程，也不要为了预览去升级，除非你本来就要换套餐。
3. 如果有入口，只选一件每周重复、而且发出前本来就要人看的事。例如：把一组供应商邮件整理成表格，或为一封客户邮件准备回复草稿。用你现在的做法做一次，再用 Gemini 智能体做一次。
4. 并排检查三件事：该找的材料找到了没有，不该改的内容有没有被改，对外发送前有没有停下来等你批准。把人工补救的分钟数记下来。
5. 团队 mini 如果已经能创建，先只分享一个不含客户隐私的文件夹，看它的邮箱、可见范围和操作记录。企业账号里这项默认关闭的话，不要绕过管理员去开。Claude 模型是否打开，留给管理员按数据范围决定；OpenAI 模型等下周预览真正出现在你的管理台里再评估。

可以记一张空表：

| 日期 | 套餐 | 入口有无 | 任务 | 原来用时 | 智能体用时 | 人工补救分钟 | 对外发送前是否需批准 | 是否继续用 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 填当天 | 填套餐名 | 有 / 无 | 整理邮件 / 起草回复 | 填分钟 | 填分钟 | 填分钟 | 是 / 否 | 是 / 否 |

选工具时如果还在比较聊天助手和办公套件里的 AI，可以接着看 [2026 年值得入手的 AI 效率工具](/posts/best-ai-productivity-tools/)。Gemini 4 Neon 本身的定位，见 [Gemini 4 Neon 上线说明](/posts/gemini-4-neon-guide/)。这次新闻没有改 Neon 的模型能力，只是说这个智能体针对 Neon 做了优化。

## 常见问题

### 我的 Google 账号今天就能用上 Gemini 智能体吗？

不一定。Google Workspace 博客写，从当天起，Gemini 智能体逐步推送给 Google Workspace Business Standard 和 Business Plus 的新自助客户，应用内和网页、移动端的独立智能体都能用；Business Starter 的客户只能用网页和移动端的独立智能体。已有的合资格 Business 和 Enterprise 客户会在接下来几周分批进入，也可以加入 Gemini Beta 计划争取更快开通，Beta 从 Plus 套餐开始。这次初始推送不包括 Enterprise Starter、Google Workspace for Education 和个人 Google One 账号。

### minis 和个人的 Gemini 智能体有什么区别？

Gemini 智能体覆盖你在 Workspace 里的整体工作。minis 是针对某一项职能、角色或持续项目的专用智能体。个人 mini 在你自己的 Workspace 身份下工作，只能用你授权的工具和文件，没有你的明确批准不能对外发信。团队 mini 有自己的已验证 Workspace 账号、邮箱（形如 name@agents.yourcompany.com）、Drive、日历和云端电脑，新建时对你的私人数据零访问，要像新同事一样由你分享文件夹、转发邮件或拉进 Chat。Workspace 博客写，minis 从团队 mini 开始以预览形式推出，个人 mini 以及团队 mini 在 Chat、Docs 和邮件里的多人协作，会在随后几周分批跟上。

### 现在就能在 Gemini 智能体里选 OpenAI 的模型吗？

还不能按「今天已上线」来理解。Sundar Pichai 的博客写，管理员今天可以另外打开 Anthropic 的 Claude Opus 5.5 和 Claude Sonnet 5.5；OpenAI 模型将于下周以预览形式进入该智能体。Google 没有公布下周具体是哪一天，也没有说明会开放哪些 OpenAI 模型、怎么计价。

### 智能体会不会不经确认就把邮件发出去？

官方举的跨公司约会议例子里，Gemini 会起草对外邮件，停在确认环节，你审阅后点批准，邮件才以你的名义发出。之后它跟踪回复、找大家都方便的时间，发送日历邀请前还会再确认一次。Workspace 博客也写，Gmail 和 Google Chat 是编排和确认的界面，对外动作要先批准。这是产品设计说明，不是对每一次操作的独立测试结论。上线后仍建议你自己走一遍：看确认按钮在不在、草稿内容对不对。

### 小团队要不要为了这件事换掉现在的办公工具？

不要整套换。这次变化是把一个能跨应用执行多步骤任务的智能体，分批放进 Workspace，并预览专用的 minis。已有客户多数还要等几周。先确认自己的套餐和账号里有没有入口，再挑一件每周都重复、而且发出去之前本来就要人看一眼的事，比如整理供应商邮件或起草客户回复，对照原来的做法看省了多少时间。没有入口，就先记下套餐限制，不要为了预览功能改流程。

## 信息来源

- Google 官方博客，Sundar Pichai，2026-12-09：[Bringing the Gemini agent to businesses everywhere](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)。全球扩展、Workspace 与 Gmail AI Inbox、minis、Claude 今天可由管理员打开、OpenAI 下周预览，以这篇为准。
- Google Workspace 博客，2026-12-09：[Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)。套餐与新老客户节奏、排除范围、个人与团队 mini 的身份边界、确认环节、管理台地址，以这篇为准。
- Google Cloud 博客，Thomas Kurian，2026-12-09：[Scaling the Gemini agent for every business](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)。面向不同规模组织、自助方案 Team Standard / Team Premium、动态路由、Knowledge Catalog 的自测数字、minis 预览与 10 天推出，以这篇为准。
- X，@sundarpichai，2026-12-09 16:54 UTC：[rolling it out globally today](https://x.com/sundarpichai/status/2130707563381694577)。
- X，@Google，2026-12-09 17:44 UTC：[expanding global access](https://x.com/Google/status/2130720360748220839)。
- VentureBeat，Carl Franzen，2026-12-09：[Google launches its Gemini Agent for Workspace](https://venturebeat.com/orchestration/google-launches-its-gemini-agent-for-workspace-with-support-for-anthropic-openai-and-new-minis-for-individual-employees)。从私下预览到分阶段全球推送的报道。
- IT之家，经新浪科技，2026-12-09 22:08 北京时间：[谷歌推出企业版 Gemini 智能体](https://finance.sina.com.cn/tech/digi/2026-12-09/doc-inkcqehx6228439.shtml)。当地时间 12 月 9 日全球推出、OpenAI 下周预览、按量付费或含量订阅的转述。

官方没有写出的美元价格、各账号里的按钮位置、OpenAI 预览的具体日期，本文没有补。Knowledge Catalog 的准确度、延迟和 token 数字来自 Google 自己的基准，不是第三方复测。
