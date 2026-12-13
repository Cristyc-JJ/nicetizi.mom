import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const KNOWLEDGE_CATEGORIES = [
  { slug: 'tizi-recommend', name: '梯子推荐指南', desc: '2026–2027 梯子选购、稳定性评估与性价比对比方法' },
  { slug: 'clients', name: '手机与电脑客户端', desc: 'Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 配置教程' },
  { slug: 'plans-lines', name: '套餐与线路原理', desc: '月付年付对比、流量倍率计算与线路长期可用性判断' },
  { slug: 'network', name: '线路与网络技术', desc: 'IPLC/IEPL 专线、BGP 中转、CN2 GIA 与晚高峰拥堵分析' },
  { slug: 'ai-streaming', name: 'AI 与流媒体网络', desc: 'ChatGPT、Claude、Gemini、Netflix 与 YouTube 4K 使用指南' },
  { slug: 'troubleshooting', name: '故障排查与安全', desc: '节点连接失败、订阅更新报错与晚高峰降速排查步骤' },
] as const;

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'tizi-recommend',
      'clients',
      'plans-lines',
      'network',
      'ai-streaming',
      'troubleshooting',
    ]),
    directAnswer: z.string(),
    updatedAt: z.string(),
    keywords: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    relatedLinks: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { knowledge };
