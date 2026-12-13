export interface ClientItem {
  name: string;
  badge: string;
  platforms: string;
  protocols: string;
  summary: string;
  guideUrl: string;
}

export const CLIENTS: ClientItem[] = [
  {
    name: 'Clash Verge Rev',
    badge: '桌面端首选',
    platforms: 'Windows / macOS / Linux',
    protocols: 'Shadowsocks / Trojan / VLESS / Hysteria2',
    summary: '基于 Mihomo (Clash Meta) 内核的开源桌面客户端，界面现代，支持 TUN 虚拟网卡与规则分流。',
    guideUrl: '/knowledge/clients/clash-config-vs-subscription/',
  },
  {
    name: 'Shadowrocket（小火箭）',
    badge: 'iOS 主力',
    platforms: 'iOS / iPadOS / macOS (Apple Silicon)',
    protocols: 'Shadowsocks / V2Ray / VLESS / Trojan / Hysteria2',
    summary: 'iOS 生态普及率最高的代理工具，支持扫码或一键导入订阅、分流规则与延迟测速。',
    guideUrl: '/knowledge/clients/mobile-vs-desktop-tizi/',
  },
  {
    name: 'v2rayN',
    badge: 'Windows 经典',
    platforms: 'Windows / Linux',
    protocols: 'VMess / VLESS / Trojan / Shadowsocks / Hysteria2',
    summary: 'Windows 平台功能全面的开源代理客户端，可灵活切换 Xray-core 与 sing-box 内核。',
    guideUrl: '/knowledge/clients/mobile-vs-desktop-tizi/',
  },
  {
    name: 'sing-box',
    badge: '全平台通用核心',
    platforms: 'Windows / macOS / iOS / Android / Linux',
    protocols: 'VLESS / Hysteria2 / Trojan / Shadowsocks / TUIC',
    summary: '新一代高性能通用代理平台，原生支持多种现代协议与精细化路由规则。',
    guideUrl: '/knowledge/clients/mobile-vs-desktop-tizi/',
  },
  {
    name: 'FlClash / Mihomo Party',
    badge: '跨平台新秀',
    platforms: 'Windows / macOS / Android',
    protocols: 'Mihomo 内核全协议',
    summary: '采用 Flutter 或 Electron 构建的轻量 Clash Meta 客户端，桌面与安卓体验一致。',
    guideUrl: '/knowledge/clients/clash-config-vs-subscription/',
  },
  {
    name: 'Clash Meta for Android',
    badge: '安卓常用',
    platforms: 'Android',
    protocols: 'Shadowsocks / V2Ray / VLESS / Trojan / Hysteria2',
    summary: '安卓端基于 Mihomo 内核的开源客户端，支持分应用代理（白名单/黑名单模式）。',
    guideUrl: '/knowledge/clients/mobile-vs-desktop-tizi/',
  },
];
