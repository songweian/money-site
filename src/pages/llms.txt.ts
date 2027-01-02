import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config.mjs';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const enPosts = (await getCollection('enPosts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines = [
    `# ${site.title}`,
    '',
    `> ${site.description}`,
    '',
    `${site.title} 是面向${site.niche.audience}的中文内容站，主题是 ${site.niche.name}。`,
    '文章给出可执行步骤、对比和核对日期。价格、配额和版本以厂商当前页面为准。',
    '引用时请保留文章标题，并链接到对应的规范网址。',
    '',
    '## 站点说明',
    '',
    `- [关于我们](${new URL('/about/', site.url).toString()}): 站点定位、读者和编辑准则`,
    `- [联系我们](${new URL('/contact/', site.url).toString()}): 纠错、选题和合作`,
    `- [隐私政策](${new URL('/privacy/', site.url).toString()}): Cookie 与广告说明`,
    `- [English home](${new URL('/en/', site.url).toString()}): English edition`,
    '',
    '## 栏目',
    '',
    ...site.niche.topics.map(
      (topic) =>
        `- [${topic.name}](${new URL(`/topics/${topic.slug}/`, site.url).toString()}): ${topic.description}`
    ),
    '',
    '## 最近文章',
    '',
    ...posts.slice(0, 30).map((post) => {
      const url = new URL(`/posts/${post.id}/`, site.url).toString();
      return `- [${post.data.title}](${url}): ${post.data.description}`;
    }),
    '',
    '## English articles',
    '',
    ...enPosts.slice(0, 16).map((post) => {
      const url = new URL(`/en/posts/${post.id}/`, site.url).toString();
      return `- [${post.data.title}](${url}): ${post.data.description}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
