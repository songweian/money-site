import { site, allTopics } from '../site.config.mjs';

export type Lang = 'zh' | 'en';

/** 这些地区默认中文，其余地区默认英文。手动选择会覆盖。 */
export const ZH_REGIONS = ['CN', 'TW', 'HK', 'MO'];

export function barePath(pathname: string): string {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const rest = pathname.replace(/^\/en/, '') || '/';
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

export function isEnglishPath(pathname: string): boolean {
  return pathname === '/en' || pathname.startsWith('/en/');
}

export function withLocale(lang: Lang, pathname: string): string {
  let path = barePath(pathname);
  if (path !== '/' && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) path += '/';
  if (lang === 'zh') return path;
  return path === '/' ? '/en/' : `/en${path}`;
}

const EN_TOPIC_NAMES: Record<string, { name: string; description: string }> = {
  cpp: {
    name: 'Custom Product Pages',
    description: 'Organic CPP keywords, creative splits, conversion reviews, and review pitfalls',
  },
  'aso-keywords': {
    name: 'Keywords & Organic Search',
    description: 'Keyword field strategy, title/subtitle layout, popularity and difficulty',
  },
  'aso-tools': {
    name: 'ASO Tools',
    description: 'Hands-on comparisons of ASO.dev, MobileAction, AppTweak, Sensor Tower, ASO100',
  },
  'apple-ads': {
    name: 'Apple Ads',
    description: 'Search Results ads paired with CPP creatives and organic growth',
  },
  competitor: {
    name: 'Competitive Intel',
    description: 'Competitor keyword matrices, CPP detection, charts and review insights',
  },
  'ai-tools': {
    name: 'AI Tools (Archive)',
    description: 'Archived: AI tool reviews',
  },
  automation: {
    name: 'Automation (Archive)',
    description: 'Archived: automation workflows',
  },
  prompt: {
    name: 'Prompts (Archive)',
    description: 'Archived: prompt engineering',
  },
  productivity: {
    name: 'Productivity (Archive)',
    description: 'Archived: productivity methods',
  },
  devops: {
    name: 'Dev & Ops (Archive)',
    description: 'Archived: developer tooling',
  },
};

function buildTopics(): Record<Lang, Record<string, { name: string; description: string }>> {
  const zh: Record<string, { name: string; description: string }> = {};
  const en: Record<string, { name: string; description: string }> = {};
  for (const t of allTopics()) {
    zh[t.slug] = { name: t.name, description: t.description };
    en[t.slug] = EN_TOPIC_NAMES[t.slug] ?? {
      name: t.name,
      description: t.description,
    };
  }
  return { zh, en };
}

export const topics = buildTopics();

export const ui = {
  zh: {
    siteTitle: site.title,
    siteDescription: site.description,
    tagline: site.tagline,
    language: '语言',
    home: '首页',
    about: '关于',
    search: '搜索',
    topics: '栏目',
    tools: 'ASO 工具',
    readLatest: '阅读最新文章',
    subscribe: '订阅 RSS',
    articles: '篇深度文章',
    topicCount: '个专题栏目',
    daily: '每日',
    dailyHint: '自动更新',
    latest: '最新文章',
    browseTopics: '查看全部栏目 →',
    browseByTopic: '按专题浏览',
    emptyPosts: '还没有文章，运行 npm run gen:seed 生成首批内容。',
    publishedOn: '发布于',
    updatedOn: '更新于',
    toc: '本文目录',
    faq: '常见问题',
    related: '相关阅读',
    ad: '广告',
    skip: '跳到主要内容',
    footerAbout: '关于',
    copyright: '本站内容由专家流程校验，工具数据请以官网为准',
    postsUnit: '篇',
    aboutTitle: '关于我们',
    contactTitle: '联系我们',
    privacyTitle: '隐私政策',
    searchTitle: '站内搜索',
    notFoundTitle: '页面不存在',
    toolsTitle: 'ASO 工具库',
    toolsIntro: '写作与实操会反复用到的官方后台与第三方情报平台，链接可统一换成联盟地址。',
    visitTool: '打开工具',
    official: '官方',
    platform: '平台',
  },
  en: {
    siteTitle: site.titleEn,
    siteDescription:
      'Practical App Store Optimization guides: organic Custom Product Pages (CPP) keywords, metadata layout, competitive intel, and ASO tool stack choices.',
    tagline: 'CPP × organic keywords: App Store growth that actually ships',
    language: 'Language',
    home: 'Home',
    about: 'About',
    search: 'Search',
    topics: 'Topics',
    tools: 'ASO Tools',
    readLatest: 'Read the latest',
    subscribe: 'RSS',
    articles: 'in-depth articles',
    topicCount: 'topics',
    daily: 'Daily',
    dailyHint: 'updates',
    latest: 'Latest articles',
    browseTopics: 'Browse topics →',
    browseByTopic: 'Browse by topic',
    emptyPosts: 'No articles yet.',
    publishedOn: 'Published',
    updatedOn: 'Updated',
    toc: 'On this page',
    faq: 'FAQ',
    related: 'Related reading',
    ad: 'Ad',
    skip: 'Skip to content',
    footerAbout: 'About',
    copyright: 'Checked before publishing; verify live vendor data on official sites',
    postsUnit: 'articles',
    aboutTitle: 'About',
    contactTitle: 'Contact',
    privacyTitle: 'Privacy policy',
    searchTitle: 'Search',
    notFoundTitle: 'Page not found',
    toolsTitle: 'ASO tool stack',
    toolsIntro:
      'Official consoles and third-party intel platforms we use in guides. Swap in affiliate URLs in site.config when you have them.',
    visitTool: 'Open tool',
    official: 'Official',
    platform: 'Platform',
  },
} as const;
