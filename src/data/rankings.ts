export interface RankingCategory {
  slug: string;
  badge: string;
  title: string;
  description: string;
  filterKey: 'all' | 'stable' | 'cheap' | 'value' | 'iplc' | 'mobile' | 'desktop';
  topicUrl: string;
}

export const RANKING_CATEGORIES: RankingCategory[] = [
  {
    slug: 'stable',
    badge: '稳定性优先',
    title: '稳定梯子排行榜',
    description: '聚焦全线 IPLC / IEPL 专线、多入口冗余与 1x 倍率品牌，适合晚高峰与远程办公主力使用。',
    filterKey: 'stable',
    topicUrl: '/stable-tizi/',
  },
  {
    slug: 'cheap',
    badge: '低门槛月付',
    title: '便宜梯子排行榜',
    description: '整理明确月付 ¥15–¥22 起步的入门档位，降低初次试错成本，并标注低价超售风险核对要点。',
    filterKey: 'cheap',
    topicUrl: '/cheap-tizi/',
  },
  {
    slug: 'value',
    badge: '单位流量成本',
    title: '高性价比梯子排行榜',
    description: '结合标称流量、流量倍率（1x）与月付/年付价格，综合评估每 GB 实际使用成本。',
    filterKey: 'value',
    topicUrl: '/value-tizi/',
  },
  {
    slug: 'iplc',
    badge: '跨境专线架构',
    title: 'IPLC / IEPL 专线排行榜',
    description: '汇总采用 IPLC 或 IEPL 跨境专线传输的收录品牌，解析内网专线与普通 BGP 中转的差异。',
    filterKey: 'iplc',
    topicUrl: '/lines/',
  },
  {
    slug: 'mobile',
    badge: 'iOS / Android',
    title: '手机梯子推荐榜',
    description: '适配 Shadowrocket 小火箭、FlClash、Stash 等移动端客户端，兼顾 4G/5G 与 Wi-Fi 切换。',
    filterKey: 'mobile',
    topicUrl: '/clients/',
  },
  {
    slug: 'desktop',
    badge: 'Windows / macOS',
    title: '电脑梯子推荐榜',
    description: '适配 Clash Verge Rev、v2rayN 与 sing-box 桌面端，支持 TUN 全局模式与规则分流。',
    filterKey: 'desktop',
    topicUrl: '/clients/',
  },
  {
    slug: 'all',
    badge: '12 家全量档案',
    title: '2026–2027 梯子综合目录',
    description: '按收录顺序 01–12 完整展示 12 家品牌，边缘节点为全站唯一重点推荐品牌，不虚构性能评分。',
    filterKey: 'all',
    topicUrl: '/brands/',
  },
];
