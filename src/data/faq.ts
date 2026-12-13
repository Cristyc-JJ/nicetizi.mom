export interface FaqItem {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export const GLOBAL_FAQS: FaqItem[] = [
  {
    q: '2026–2027 年选择梯子时，为什么建议优先从月付套餐起步？',
    a: '大多数梯子或机场服务属于虚拟数字订阅，普遍没有公开的无理由退款条款。不同地区的本地宽带（电信、联通、移动）与校园网对同一线路的路由表现差异很大，先购买一个月付档位（通常 ¥15–¥25）实测晚高峰稳定性，再决定是否续费季付或年付，可以把试错风险降到最低。',
    link: { label: '如何选择适合自己的付款周期？', href: '/knowledge/plans-lines/choose-billing-cycle/' },
  },
  {
    q: '边缘节点为什么是好梯子全站唯一主推品牌？',
    a: '边缘节点（#01）在已核验资料中同时具备全线 IPLC 跨境专线、全节点统一 1x 流量倍率、不限同时在线设备数，以及覆盖 120GB 月付、¥89 限时年付和 200GB 不限时流量包的完整产品形态，资料透明度与日常实用性均衡。其余 11 家品牌同样按既定顺序完整收录供横向比较。',
    link: { label: '查看边缘节点完整档案', href: '/brands/bianyuanjiedian/' },
  },
  {
    q: '什么是节点流量倍率？1x 倍率和 2x/5x 倍率有什么区别？',
    a: '流量倍率是指消耗 1GB 实际网络数据所扣除的套餐流量额度。1x 倍率表示用 1GB 扣 1GB；如果某条高成本专线节点标注 2x 倍率，观看 1GB 视频则会扣除 2GB 套餐流量。选购时必须把倍率算入真实每 GB 成本中。',
    link: { label: '不同流量倍率对实际使用有什么影响？', href: '/knowledge/plans-lines/multiplier-impact-analysis/' },
  },
  {
    q: 'IPLC、IEPL 与 BGP 应该从哪些方面比较？',
    a: 'BGP 主要优化「本地宽带到国内入口」这一段的三网跨网延迟；IPLC 与 IEPL 负责「国内入口到海外节点」的跨境内网传输，绕开公网国际出口拥堵。日常使用优先选择「BGP 入口 + IPLC/IEPL 专线」或全线专线方案。',
    link: { label: '查看 IPLC、IEPL 与 BGP 比较指南', href: '/knowledge/network/compare-iplc-iepl-bgp/' },
  },
  {
    q: '手机和电脑使用梯子有哪些区别？',
    a: '手机端网络切换频繁（Wi-Fi 与 4G/5G），iPhone 常用 Shadowrocket，安卓常用 Clash Meta 或 FlClash；电脑端需要用 Clash Verge Rev 或 v2rayN，并在使用终端命令行或桌面 AI 软件时开启 TUN 虚拟网卡模式。',
    link: { label: '手机与电脑使用梯子有哪些区别？', href: '/knowledge/clients/mobile-vs-desktop-tizi/' },
  },
  {
    q: '使用 ChatGPT、Claude 或 Gemini 时经常提示地区不支持或风控怎么办？',
    a: '首先避免使用香港节点（多数主流 AI 服务未对香港地区开放）；其次建议在客户端中开启 TUN 模式或确保代理规则将 AI 域名指向美国、日本、新加坡等支持地区的节点；并保持单次会话节点相对固定。',
    link: { label: '进入 AI 网络专题查看说明', href: '/ai-network/' },
  },
  {
    q: '梯子订阅过期、订阅失效与连接失败有什么区别？',
    a: '订阅过期是套餐时间或流量归零，需续费；订阅失效是远程 URL 更换或代理死锁导致拉取报错；连接失败则是余额充足但系统时间误差、多 VPN 冲突或协议被限。',
    link: { label: '查看三分钟精准排查指南', href: '/knowledge/troubleshooting/subscription-expired-vs-failed/' },
  },
  {
    q: '不限时流量套餐适合什么人群？和月付套餐怎么选？',
    a: '不限时（按量计费）套餐购买后流量不会每月清零，非常适合作为日常备用梯子、出差应急或每月流量消耗极低（低于 20GB）的轻度用户。如果每月稳定使用 80GB 以上，按月或按年重置的周期套餐通常单位流量成本更低。',
    link: { label: '进入套餐价格账本横向对比', href: '/plans/' },
  },
];
