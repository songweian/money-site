/**
 * 站点总配置 —— 改这一个文件就能换赛道（niche）、换域名、开关广告、接入 ASO 工具库。
 * 生成脚本、SEO 组件、GitHub Actions 全部读取此处配置，无硬编码。
 */

export const site = {
  // ===== 基础信息 =====
  title: 'ASO 增长实验室',
  titleEn: 'ASO Growth Lab',
  tagline: 'CPP × 自然搜索关键词：把 App Store 增长打穿',
  description:
    'ASO 增长实验室专注 App Store 优化实战：自定义产品页（CPP）自然搜索关键词、元数据布局、竞品情报与 ASO 工具选型，每天更新可落地的操作步骤与避坑指南。',
  // 生产域名（Cloudflare Pages 自定义域）
  url: 'https://loc.opengear.org',
  lang: 'zh-CN',
  locale: 'zh_CN',
  timezone: 'Asia/Shanghai',
  author: {
    name: 'ASO 增长实验室',
    title: '编辑部',
  },

  // ===== 赛道 / 选题引擎配置 =====
  niche: {
    name: 'App Store 优化（ASO）与 CPP',
    brief:
      '面向独立开发者、UA/ASO 运营与增长负责人，聚焦 App Store 自然搜索增长。核心命题：自定义产品页（CPP）已支持绑定 Keywords 字段中的词并出现在自然搜索结果——不懂 CPP 关键词玩法，基本上做不好当下的 ASO。内容强调官方规则、可执行步骤、工具选型与转化率优化，拒绝空泛方法论。',
    // 当前主产栏目（生成引擎只从这里选题）
    topics: [
      {
        slug: 'cpp',
        name: 'CPP 自定义产品页',
        description: '自然搜索 CPP 关键词分配、素材分层、转化率复盘与审核避坑',
      },
      {
        slug: 'aso-keywords',
        name: '关键词与自然搜索',
        description: '100 字节 Keywords、标题副标题布局、热度难度与词群策略',
      },
      {
        slug: 'aso-tools',
        name: 'ASO 工具评测',
        description: 'ASO.dev、MobileAction、AppTweak、Sensor Tower、ASO100 等选型对比',
      },
      {
        slug: 'apple-ads',
        name: 'Apple Ads',
        description: 'Search Results 广告与 CPP 素材协同、出价与自然流量互补',
      },
      {
        slug: 'competitor',
        name: '竞品情报',
        description: '竞品关键词矩阵、CPP 曝光侦测、榜单与评论洞察',
      },
    ],
    // 历史栏目：旧文章仍可访问专题页，但不参与新选题
    archiveTopics: [
      { slug: 'ai-tools', name: 'AI 工具评测', description: '历史栏目：AI 工具评测与选型（已归档）' },
      { slug: 'automation', name: '自动化工作流', description: '历史栏目：自动化工作流（已归档）' },
      { slug: 'prompt', name: '提示词工程', description: '历史栏目：提示词工程（已归档）' },
      { slug: 'productivity', name: '效率方法论', description: '历史栏目：效率方法论（已归档）' },
      { slug: 'devops', name: '开发与运维', description: '历史栏目：开发与运维（已归档）' },
    ],
    keywordSeeds: [
      'CPP 自然搜索关键词',
      '自定义产品页 ASO',
      'App Store CPP 怎么做',
      'ASO 关键词工具推荐',
      'ASO.dev CPP Explorer',
      'MobileAction Organic CPP',
      'Keywords 字段 100 字节',
      'App Store 搜索转化率',
      '竞品关键词分析',
      'Apple Ads 与 CPP 协同',
      'ASO100 关键词覆盖',
      '自定义产品页审核被拒',
    ],
    audience: '独立开发者、ASO/UA 运营、增长负责人、出海 App 团队',
    tone: '专家口吻但讲人话：先讲规则边界，再给步骤清单与工具组合；每个结论都要能在 App Store Connect 里点出来',
  },

  // ===== ASO 工具库（写作注入 + /tools 变现页）=====
  // affiliateUrl 为空时回退到 url；拿到联盟链接后只改这里即可全站生效
  tools: [
    {
      id: 'app-store-connect',
      name: 'App Store Connect',
      url: 'https://appstoreconnect.apple.com',
      affiliateUrl: '',
      category: 'official',
      pricing: '官方免费',
      pricingEn: 'Official / free',
      bestFor: '创建/审核 CPP、分配关键词、查看产品页分析',
      bestForEn: 'Create and review CPPs, assign keywords, read product page analytics',
      highlights: ['自定义产品页', '关键词分配', 'App 分析 · 产品页', 'Deep Link'],
      highlightsEn: ['Custom Product Pages', 'Keyword assignment', 'App Analytics · Product Pages', 'Deep Link'],
      regions: ['全球'],
    },
    {
      id: 'aso-dev',
      name: 'ASO.dev',
      url: 'https://aso.dev',
      affiliateUrl: '',
      category: 'platform',
      pricing: 'Freemium / 订阅',
      pricingEn: 'Freemium / subscription',
      bestFor: '独立开发者与中小团队做自然词挖掘和 CPP 侦察',
      bestForEn: 'Indie and small teams mining organic terms and CPP intel',
      highlights: ['查找自然关键词', 'CPP Explorer', '竞品关键词矩阵', '元数据编辑器'],
      highlightsEn: ['Find organic keywords', 'CPP Explorer', 'Competitor keyword matrix', 'Metadata editor'],
      regions: ['全球'],
    },
    {
      id: 'mobileaction',
      name: 'MobileAction',
      url: 'https://www.mobileaction.co',
      affiliateUrl: '',
      category: 'platform',
      pricing: '订阅制',
      pricingEn: 'Subscription',
      bestFor: '需要系统追踪「自然搜索里出现了哪些 CPP」的团队',
      bestForEn: 'Teams that systematically track which CPPs appear in organic search',
      highlights: ['Organic CPP Results', '按 App / 按关键词看 CPP', '竞品 CPP 创意', '关键词情报'],
      highlightsEn: ['Organic CPP Results', 'CPP by app / by keyword', 'Competitor CPP creatives', 'Keyword intel'],
      regions: ['全球'],
    },
    {
      id: 'apptweak',
      name: 'AppTweak',
      url: 'https://www.apptweak.com',
      affiliateUrl: '',
      category: 'platform',
      pricing: '订阅制',
      pricingEn: 'Subscription',
      bestFor: '需要研究报告级 ASO 分析与 CPP 策略文档的团队',
      bestForEn: 'Teams that need research-grade ASO analysis and CPP strategy docs',
      highlights: ['关键词研究', 'CPP 指南与案例', '元数据建议', '多商店支持'],
      highlightsEn: ['Keyword research', 'CPP guides and cases', 'Metadata suggestions', 'Multi-store support'],
      regions: ['全球'],
    },
    {
      id: 'sensor-tower',
      name: 'Sensor Tower',
      url: 'https://sensortower.com',
      affiliateUrl: '',
      category: 'platform',
      pricing: '企业订阅',
      pricingEn: 'Enterprise subscription',
      bestFor: '需要下载量估算、品类份额与大型竞品情报的团队',
      bestForEn: 'Teams needing download estimates, category share, and large-scale intel',
      highlights: ['市场估算', '关键词研究', '广告情报', '品类趋势'],
      highlightsEn: ['Market estimates', 'Keyword research', 'Ads intel', 'Category trends'],
      regions: ['全球'],
    },
    {
      id: 'aso100',
      name: 'ASO100',
      url: 'https://www.aso100.com',
      affiliateUrl: '',
      category: 'platform',
      pricing: 'Freemium / 订阅',
      pricingEn: 'Freemium / subscription',
      bestFor: '主攻中国区 App Store / 安卓商店的中文团队',
      bestForEn: 'China-focused App Store / Android store teams',
      highlights: ['关键词覆盖', '搜索指数', '竞品对比', '榜单监控'],
      highlightsEn: ['Keyword coverage', 'Search index', 'Competitor compare', 'Chart monitoring'],
      regions: ['中国'],
    },
    {
      id: 'data-ai',
      name: 'data.ai',
      url: 'https://www.data.ai',
      affiliateUrl: '',
      category: 'platform',
      pricing: '企业订阅',
      pricingEn: 'Enterprise subscription',
      bestFor: '需要跨市场下载与收入估算的增长/战略团队',
      bestForEn: 'Growth and strategy teams needing cross-market download/revenue estimates',
      highlights: ['下载与收入估算', '品类排行', '竞品监控'],
      highlightsEn: ['Download and revenue estimates', 'Category rankings', 'Competitor monitoring'],
      regions: ['全球'],
    },
    {
      id: 'apple-ads',
      name: 'Apple Ads',
      url: 'https://ads.apple.com',
      affiliateUrl: '',
      category: 'official',
      pricing: '按展示/点击消耗',
      pricingEn: 'Spend-based',
      bestFor: '用付费搜索验证词意，并把高转化 CPP 素材反哺自然搜索',
      bestForEn: 'Validate intent with paid search and feed winning CPP creatives back to organic',
      highlights: ['Search Results', 'CPP 素材投放', 'Search Match', '自定义产品页链接'],
      highlightsEn: ['Search Results', 'CPP creative placements', 'Search Match', 'Custom product page links'],
      regions: ['全球'],
    },
  ],

  // ===== 内容生产策略 =====
  content: {
    postsPerRun: 1,
    minWords: 1400,
    maxInternalLinks: 5,
    language: 'zh-CN',
  },

  // ===== 广告变现 =====
  ads: {
    enabled: true,
    client: 'ca-pub-7888423026579133',
    slots: {
      header: '',
      inArticle: '',
      sidebar: '',
      footer: '',
    },
    autoAds: true,
  },

  // ===== 站点运营 =====
  nav: [
    { href: '/', label: '首页', labelEn: 'Home' },
    { href: '/topics/cpp/', label: 'CPP', labelEn: 'CPP' },
    { href: '/topics/aso-keywords/', label: '关键词', labelEn: 'Keywords' },
    { href: '/tools/', label: 'ASO 工具', labelEn: 'Tools' },
    { href: '/about/', label: '关于', labelEn: 'About' },
  ],
  footerLinks: [
    { href: '/about/', label: '关于我们' },
    { href: '/tools/', label: 'ASO 工具库' },
    { href: '/privacy/', label: '隐私政策' },
    { href: '/contact/', label: '联系我们' },
    { href: '/rss.xml', label: 'RSS' },
  ],
  social: {
    github: '',
    x: '',
  },
  icp: '',
  copyrightHolder: 'ASO 增长实验室',
  monetizationNote:
    '本站通过展示广告与（可选）工具推广链接维持运营。评测结论独立于商业合作；含推广链接时会明确标注。',

  analytics: {
    cloudflareToken: '',
    googleSiteVerification: '',
    baiduSiteVerification: '',
  },
};

/** 当前栏目 + 归档栏目（专题页路由与 i18n 用） */
export function allTopics() {
  return [...site.niche.topics, ...(site.niche.archiveTopics ?? [])];
}

/** 工具外链：优先联盟链接 */
export function toolHref(tool) {
  return (tool.affiliateUrl && String(tool.affiliateUrl).trim()) || tool.url;
}

/** 写入 LLM Prompt 的工具清单摘要 */
export function toolsBrief() {
  return site.tools
    .map(
      (t) =>
        `- ${t.name}（${t.pricing}，${t.bestFor}）：${t.highlights.join('、')} → ${toolHref(t)}`
    )
    .join('\n');
}

export default site;
