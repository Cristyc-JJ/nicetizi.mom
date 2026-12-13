import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('knowledge');
  return rss({
    title: '好梯子（nicetizi.mom）知识库与梯子指南',
    description: '2026–2027 梯子推荐、稳定梯子对比、客户端教程、线路百科与故障排查更新订阅。',
    site: context.site ?? 'https://nicetizi.mom',
    items: posts.map((post) => {
      const slug = post.id.split('/').pop();
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: new Date(post.data.updatedAt),
        link: `/knowledge/${post.data.category}/${slug}/`,
      };
    }),
  });
}
