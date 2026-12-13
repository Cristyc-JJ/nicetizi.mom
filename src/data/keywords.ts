export interface KeywordCluster {
  group: string;
  primaryKeyword: string;
  targetUrl: string;
  secondaryKeywords: string[];
}

export const KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    group: '核心关键词',
    primaryKeyword: '梯子推荐',
    targetUrl: '/',
    secondaryKeywords: ['2026 梯子推荐', '2027 梯子推荐', '好用的梯子', '梯子品牌推荐'],
  },
  {
    group: '稳定性关键词',
    primaryKeyword: '稳定梯子推荐',
    targetUrl: '/stable-tizi/',
    secondaryKeywords: ['长期稳定梯子', '晚高峰稳定梯子', '不容易断线的梯子', '专线梯子推荐'],
  },
  {
    group: '价格关键词',
    primaryKeyword: '便宜梯子推荐',
    targetUrl: '/cheap-tizi/',
    secondaryKeywords: ['月付梯子推荐', '低价机场推荐', '付费梯子推荐'],
  },
  {
    group: '性价比关键词',
    primaryKeyword: '性价比梯子推荐',
    targetUrl: '/value-tizi/',
    secondaryKeywords: ['高性价比梯子', '每 GB 流量成本', '大流量梯子'],
  },
  {
    group: '设备与客户端',
    primaryKeyword: '手机与电脑梯子推荐',
    targetUrl: '/clients/',
    secondaryKeywords: ['Clash Verge Rev', 'Shadowrocket 梯子', 'v2rayN 梯子', 'sing-box 梯子'],
  },
  {
    group: 'AI 与流媒体',
    primaryKeyword: 'ChatGPT 与流媒体梯子',
    targetUrl: '/ai-network/',
    secondaryKeywords: ['Claude 网络连接', 'Gemini 网络连接', 'Netflix 梯子推荐', 'YouTube 4K'],
  },
];
