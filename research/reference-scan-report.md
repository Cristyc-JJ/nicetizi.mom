# 参考网站扫描报告（Reference Scan Report）

本报告记录对 4 个参考网站的实际 HTTP 访问、robots.txt、Sitemap 索引与代表性页面扫描结果。未访问的 Sitemap 其余页面明确列为未覆盖页面，不作虚构声明。

## 一、总体扫描统计

| 网站 | 入口 URL | robots.txt | Sitemap 发现 URL 数 | 实际访问页面数 | 成功 (200) | 失败 | 未覆盖 URL 数 |
|---|---|---|---|---|---|---|---|
| 买机场 (`https://maijichang.com`) | https://maijichang.com/airport-ranking/ | 200 | 170 | 20 | 20 | 0 | 150 |
| 机场雷达 (`https://jcleida.com`) | https://jcleida.com/ | 200 | 94 | 20 | 19 | 1 | 74 |
| 翻墙机场 (`https://fanqiangjichang.cc`) | https://fanqiangjichang.cc/ | 200 | 48 | 20 | 20 | 0 | 28 |
| 机场SSR (`https://jichangssr.vip`) | https://jichangssr.vip/ | 200 | 104 | 20 | 20 | 0 | 84 |

## 二、买机场（https://maijichang.com）扫描详情

### 2.1 robots.txt
```text
User-agent: *
Disallow: /go/
Allow: /

User-agent: bingbot
Disallow: /go/
Allow: /
Crawl-delay: 1

Sitemap: https://maijichang.com/sitemap-index.xml
```

### 2.2 Sitemap 检查
- `https://maijichang.com/sitemap.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found
- `https://maijichang.com/sitemap_index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found
- `https://maijichang.com/sitemap-index.xml` → HTTP 200 | 子 Sitemap: 1 | URL 数: 0 | 错误: None
- `https://maijichang.com/sitemap-0.xml` → HTTP 200 | 子 Sitemap: 0 | URL 数: 170 | 错误: None

### 2.3 实际访问页面列表
| URL | HTTP | Title | H1 | Table 数 | 图片数 | 内链数 |
|---|---|---|---|---|---|---|
| https://maijichang.com/airport-ranking/ | 200 | 机场排行榜 2026：34 家机场综合排名与横向对比 - 买机场 | 机场排行榜 2026：34 家机场横评，按综合实力排好序 | 12 | 70 | 122 |
| https://maijichang.com/ | 200 | 买机场 - 机场测评与选购指南，34 家机场一站对比 | 买机场之前，先把 34 家机场放在一起比一比 | 1 | 23 | 83 |
| https://maijichang.com/airport-recommend/ | 200 | 机场推荐 2026：34 家稳定好用的机场对比与选购指南 - 买机场 | 机场推荐 2026：34 家机场横向对比，按用途帮你选好 | 12 | 70 | 129 |
| https://maijichang.com/cheap-airport/ | 200 | 便宜机场推荐 2026：月均 10 元内的低价稳定机场 - 买机场 | 便宜机场推荐：月均不到 10 元，也能买到稳定的专线机场 | 12 | 69 | 121 |
| https://maijichang.com/stable-airport/ | 200 | 稳定机场推荐 2026：晚高峰不掉速、长久好用的专线机场 - 买机场 | 稳定机场推荐：晚高峰不卡顿，这几家才是真正能当主力的专线 | 12 | 70 | 123 |
| https://maijichang.com/value-airport/ | 200 | 性价比机场推荐 2026：折算每 GB 真实单价的高性价比机场 - 买机场 | 性价比机场推荐：算清每 GB 单价，不花冤枉钱买虚假大流量 | 12 | 69 | 120 |
| https://maijichang.com/iplc-airport/ | 200 | 专线机场推荐 2026：真正全 IPLC / IEPL 专线的防封稳定机场 - 买机场 | 专线机场推荐：认准全 IPLC / IEPL，看清线路类型再下单 | 12 | 62 | 112 |
| https://maijichang.com/premium-airport/ | 200 | 优质机场推荐 2026：原生 IP、4K 流媒体全解锁的高端专线 - 买机场 | 优质机场推荐：全 IPLC 专线、原生 IP 全解锁，专为挑剔用户打造 | 12 | 70 | 124 |
| https://maijichang.com/veteran-airport/ | 200 | 老牌机场推荐 2026：团队经验丰富、运营透明的靠谱机场 - 买机场 | 老牌机场推荐：看团队经验和运营记录，长期用网更放心 | 12 | 69 | 118 |
| https://maijichang.com/clash-airport/ | 200 | Clash 机场推荐 2026：适配 Clash Verge 与 Meta 内核的稳定机场 - 买机场 | Clash 机场推荐：适配 Verge 与 Meta 内核，专线稳定分流不折腾 | 12 | 69 | 116 |
| https://maijichang.com/xiaohuojian-airport/ | 200 | 小火箭机场推荐 2026：新手友好支持一键导入的 iOS 机场 - 买机场 | 小火箭机场推荐：苹果 iOS 一键导入，新手也能轻松上手 | 12 | 69 | 114 |
| https://maijichang.com/shadowrocket-airport/ | 200 | Shadowrocket 机场推荐 2026：进阶协议与规则策略组配置指南 - 买机场 | Shadowrocket 机场推荐：精细规则分流与策略组，进阶玩法全解析 | 12 | 69 | 114 |
| https://maijichang.com/v2rayn-airport/ | 200 | v2rayN 机场推荐 2026：适配 Windows 与 Xray 核心的高速稳定机场 - 买机场 | v2rayN 机场推荐：适配 Windows 桌面端与 Xray 核心，办公与生产力首选 | 12 | 69 | 113 |
| https://maijichang.com/coupons/ | 200 | 机场优惠码 2026：sogo云优惠码 sogo10000 等 34 家机场折扣码 - 买机场 | 机场优惠码：33 家机场折扣码一键复制 | 1 | 36 | 101 |
| https://maijichang.com/knowledge/ | 200 | 机场知识科普：机场、节点、专线、倍率一次讲清 - 买机场 | 机场知识科普：买机场前要懂的基础概念 | 0 | 1 | 66 |
| https://maijichang.com/tutorials/ | 200 | 机场使用教程：Clash、小火箭、v2rayN 订阅导入与排错 - 买机场 | 机场使用教程：从购买到导入订阅，一步步来 | 0 | 1 | 61 |
| https://maijichang.com/blog/ | 200 | 买机场博客：机场测速记录、行业观察与选购心得 - 买机场 | 买机场博客：测速记录与选购心得 | 0 | 1 | 69 |
| https://maijichang.com/topics/ | 200 | 机场与梯子专题：按需求、套餐、线路和客户端选机场 - 买机场 | 机场与梯子专题 | 0 | 1 | 62 |
| https://maijichang.com/reviews/ | 200 | 机场测评 2026：34 家机场真实测评、官网与套餐价格 - 买机场 | 机场测评：34 家机场逐一拆解 | 0 | 35 | 68 |
| https://maijichang.com/compare/ | 200 | 机场对比 2026：sogo云与热门机场逐项对比 - 买机场 | 机场对比：两家机场放一起比 | 0 | 1 | 58 |

### 2.4 未覆盖页面（共 150 个，节选前 15 个）
- https://maijichang.com/about/
- https://maijichang.com/airport-nav/
- https://maijichang.com/big-traffic-airport/
- https://maijichang.com/blog/2026-airport-buying-checklist/
- https://maijichang.com/blog/airport-prices-2026-11/
- https://maijichang.com/blog/backup-under-100/
- https://maijichang.com/blog/beginner-first-week/
- https://maijichang.com/blog/big-traffic-plans/
- https://maijichang.com/blog/business-trip-network/
- https://maijichang.com/blog/coupon-discount-list/
- https://maijichang.com/blog/developer-network/
- https://maijichang.com/blog/family-multi-device/
- https://maijichang.com/blog/foreign-trade-network/
- https://maijichang.com/blog/line-type-list/
- https://maijichang.com/blog/long-term-discounts/

## 二、机场雷达（https://jcleida.com）扫描详情

### 2.1 robots.txt
```text
User-agent: *
Disallow: /go/
Allow: /
Sitemap: https://jcleida.com/sitemap.xml
```

### 2.2 Sitemap 检查
- `https://jcleida.com/sitemap.xml` → HTTP 200 | 子 Sitemap: 0 | URL 数: 94 | 错误: None
- `https://jcleida.com/sitemap_index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found
- `https://jcleida.com/sitemap-index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found

### 2.3 实际访问页面列表
| URL | HTTP | Title | H1 | Table 数 | 图片数 | 内链数 |
|---|---|---|---|---|---|---|
| https://jcleida.com/ | 200 | 2027机场推荐排行榜：16家机场品牌对比与稳定性选购指南｜机场雷达 | 2027 机场推荐排行榜：16家品牌对比与稳定性选购指南 | 1 | 9 | 91 |
| https://jcleida.com/index.html | 200 | 2027机场推荐排行榜：16家机场品牌对比与稳定性选购指南｜机场雷达 | 2027 机场推荐排行榜：16家品牌对比与稳定性选购指南 | 1 | 9 | 91 |
| https://jcleida.com/topics/recommend.html | 200 | 机场推荐与套餐价格｜机场雷达 | 机场推荐 | 0 | 24 | 107 |
| https://jcleida.com/tizi-tuijian.html | 200 | 2026 梯子推荐｜手机/电脑梯子软件与高性价比科学上网机场指南｜机场雷达 | 2026 梯子推荐与科学上网软件全指南 | 1 | 0 | 70 |
| https://jcleida.com/reviews/index.html | 200 | 十六家推荐机场独立深度测评与选路图专区｜机场雷达 | 十六家推荐机场独立深度测评 | 0 | 16 | 82 |
| https://jcleida.com/deals.html | 200 | 机场优惠码与优惠活动｜机场雷达 | 机场优惠码 | 0 | 6 | 62 |
| https://jcleida.com/alerts.html | 200 | 机场跑路预警与风险信号｜机场雷达 | 跑路预警 | 0 | 0 | 56 |
| https://jcleida.com/topics/shadowrocket.html | 200 | 小火箭教程与文章｜机场雷达 | 小火箭 | 0 | 8 | 60 |
| https://jcleida.com/topics/security.html | 200 | 隐私安全教程与文章｜机场雷达 | 隐私安全 | 0 | 12 | 66 |
| https://jcleida.com/topics/test.html | 200 | 测速方法教程与文章｜机场雷达 | 测速方法 | 0 | 10 | 59 |
| https://jcleida.com/topics/client.html | 200 | 客户端教程与文章｜机场雷达 | 客户端 | 0 | 11 | 60 |
| https://jcleida.com/articles/index.html | 200 | 全部文章与技术专栏｜机场雷达 | 全部文章与技术专栏 | 0 | 55 | 83 |
| https://jcleida.com/faq.html | 200 | VPN 机场常见问题深度解答 (FAQ)｜涵盖地域选路、客户端与解锁｜机场雷达 | 常见问题深度指南 (FAQ) | 0 | 0 | 98 |
| https://jcleida.com/resources.html | 200 | 代理工具与网络安全资源栏｜机场雷达 | 资源栏 | 0 | 0 | 56 |
| https://jcleida.com/about.html | 200 | 关于机场雷达｜编辑原则与内容说明 | 我们不替你做决定，只把判断依据摆清楚。 | 0 | 0 | 56 |
| https://jcleida.com/reviews/yunjiexian.html | 200 | 云界线深度测评与选路图（成立时间/晚高峰测速）｜机场雷达 | 云界线 深度测评报告 | 2 | 1 | 66 |
| https://jcleida.com/go/yunjiexian | None | ERROR: <urlopen error _ssl.c:1064: The handshake operation timed out> | - | 0 | 0 | 0 |
| https://jcleida.com/reviews/shenxing.html | 200 | 神行加速深度测评与选路图（成立时间/晚高峰测速）｜机场雷达 | 神行加速 深度测评报告 | 2 | 1 | 66 |
| https://jcleida.com/go/shenxing | 200 | 线路检测 |  | 0 | 0 | 0 |
| https://jcleida.com/reviews/liulianyun.html | 200 | 榴莲云深度测评与选路图（成立时间/晚高峰测速）｜机场雷达 | 榴莲云 深度测评报告 | 2 | 1 | 66 |

### 2.4 未覆盖页面（共 79 个，节选前 15 个）
- https://jcleida.com
- https://jcleida.com/topics/guide.html
- https://jcleida.com/posts/clash-airport-2026.html
- https://jcleida.com/posts/shadowrocket-airport-2026.html
- https://jcleida.com/posts/windows-android-client-airport.html
- https://jcleida.com/posts/ios-mac-client-airport.html
- https://jcleida.com/posts/cheap-pay-as-you-go-airport.html
- https://jcleida.com/posts/airport-promo-codes-trial.html
- https://jcleida.com/posts/iplc-iepl-dedicated-airport.html
- https://jcleida.com/posts/chatgpt-ai-streaming-airport.html
- https://jcleida.com/reviews/dalaoyun.html
- https://jcleida.com/reviews/shandianshu.html
- https://jcleida.com/reviews/huanqiuti.html
- https://jcleida.com/reviews/ermaoyun.html
- https://jcleida.com/reviews/guangsuyun.html

## 二、翻墙机场（https://fanqiangjichang.cc）扫描详情

### 2.1 robots.txt
```text
User-agent: *
Allow: /
Disallow: /brands/template-preview/
Disallow: /404
Disallow: /404.html

Sitemap: https://fanqiangjichang.cc/sitemap.xml
```

### 2.2 Sitemap 检查
- `https://fanqiangjichang.cc/sitemap.xml` → HTTP 200 | 子 Sitemap: 0 | URL 数: 48 | 错误: None
- `https://fanqiangjichang.cc/sitemap_index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found
- `https://fanqiangjichang.cc/sitemap-index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found

### 2.3 实际访问页面列表
| URL | HTTP | Title | H1 | Table 数 | 图片数 | 内链数 |
|---|---|---|---|---|---|---|
| https://fanqiangjichang.cc/ | 200 | 2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购指南 \| 墙外机场 | 2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购指南 | 17 | 48 | 76 |
| https://fanqiangjichang.cc/search/ | 200 | 全站搜索：机场品牌、套餐价格、客户端教程、线路百科与 FAQ \| 墙外机场 | 全站搜索：机场品牌、套餐价格、客户端教程、线路百科与 FAQ | 0 | 24 | 45 |
| https://fanqiangjichang.cc/recommend/ | 200 | 2026年12月机场推荐：12家机场品牌目录、快速对比表与深度评测 \| 墙外机场 | 2026年12月机场推荐：12家机场品牌目录、快速对比表与深度评测 | 16 | 48 | 64 |
| https://fanqiangjichang.cc/ranking/ | 200 | 2026年12月机场排行榜与12家机场品牌汇总目录 \| 墙外机场 | 2026年12月机场排行榜与12家机场品牌汇总目录 | 5 | 24 | 67 |
| https://fanqiangjichang.cc/ranking/stable/ | 200 | 稳定机场推荐：多线冗余、晚高峰抗拥堵与长期运维核验 \| 墙外机场 | 稳定机场推荐：多线冗余、晚高峰抗拥堵与长期运维核验 | 7 | 29 | 50 |
| https://fanqiangjichang.cc/ranking/cheap/ | 200 | 便宜机场推荐：明确月付低价档位与低价超售风险提示 \| 墙外机场 | 便宜机场推荐：明确月付低价档位与低价超售风险提示 | 9 | 31 | 52 |
| https://fanqiangjichang.cc/ranking/value/ | 200 | 性价比机场推荐：计入流量倍率后的单 GB 成本与稳定性平衡 \| 墙外机场 | 性价比机场推荐：计入流量倍率后的单 GB 成本与稳定性平衡 | 11 | 33 | 54 |
| https://fanqiangjichang.cc/ranking/monthly/ | 200 | 月付机场推荐：支持明确按月付费、降低首次选购风险 \| 墙外机场 | 月付机场推荐：支持明确按月付费、降低首次选购风险 | 13 | 35 | 55 |
| https://fanqiangjichang.cc/ranking/dedicated/ | 200 | 专线机场推荐：IEPL / IPLC 跨境专线资料公开与适用分析 \| 墙外机场 | 专线机场推荐：IEPL / IPLC 跨境专线资料公开与适用分析 | 12 | 34 | 55 |
| https://fanqiangjichang.cc/brands/ | 200 | 2026年12月机场品牌评测与12家机场档案目录 \| 墙外机场 | 2026年12月机场品牌评测与12家机场档案目录 | 12 | 48 | 55 |
| https://fanqiangjichang.cc/plans/ | 200 | 2026年12月机场套餐与价格对比（月付 / 年付 / 不限时流量套餐） \| 墙外机场 | 2026年12月机场套餐与价格对比（月付 / 年付 / 不限时流量套餐） | 7 | 24 | 45 |
| https://fanqiangjichang.cc/knowledge/ | 200 | 机场知识库：客户端教程、协议线路百科与故障排查 \| 墙外机场 | 机场知识库：客户端教程、协议线路百科与故障排查 | 0 | 24 | 47 |
| https://fanqiangjichang.cc/guides/ | 200 | 2026年12月机场选购指南与避坑深度专题 \| 墙外机场 | 2026年12月机场选购指南与避坑深度专题 | 0 | 24 | 47 |
| https://fanqiangjichang.cc/faq/ | 200 | 机场常见问题（FAQ）：机场选购、套餐价格、订阅导入与客户端使用指南 \| 墙外机场 | 机场常见问题（FAQ）：机场选购、套餐价格、订阅导入与客户端使用指南 | 0 | 24 | 60 |
| https://fanqiangjichang.cc/brands/bianyuanjiedian/ | 200 | 边缘节点评测与套餐价格（EdgeNova）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 边缘节点评测与套餐价格（EdgeNova）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |
| https://fanqiangjichang.cc/brands/jilianyun/ | 200 | 极连云评测与套餐价格（JiLianYun）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 极连云评测与套餐价格（JiLianYun）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |
| https://fanqiangjichang.cc/brands/guangnianti/ | 200 | 光年梯评测与套餐价格（Lightyear）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 光年梯评测与套餐价格（Lightyear）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |
| https://fanqiangjichang.cc/brands/sujie/ | 200 | 速界评测与套餐价格（SpeedWorld）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 速界评测与套餐价格（SpeedWorld）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |
| https://fanqiangjichang.cc/brands/kuaili/ | 200 | 快狸评测与套餐价格（KuaiLi）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 快狸评测与套餐价格（KuaiLi）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |
| https://fanqiangjichang.cc/brands/kexinyun/ | 200 | 可信云评测与套餐价格（Kosing Cloud）：线路资料、协议兼容与购买注意事项 \| 墙外机场 | 可信云评测与套餐价格（Kosing Cloud）：线路资料、协议兼容与购买注意事项 | 5 | 25 | 48 |

### 2.4 未覆盖页面（共 28 个，节选前 15 个）
- https://fanqiangjichang.cc/sitemap/
- https://fanqiangjichang.cc/about/
- https://fanqiangjichang.cc/contact/
- https://fanqiangjichang.cc/editorial-policy/
- https://fanqiangjichang.cc/review-methodology/
- https://fanqiangjichang.cc/disclosure/
- https://fanqiangjichang.cc/privacy/
- https://fanqiangjichang.cc/terms/
- https://fanqiangjichang.cc/disclaimer/
- https://fanqiangjichang.cc/brands/yunjiexian/
- https://fanqiangjichang.cc/brands/dalaoyun/
- https://fanqiangjichang.cc/brands/huanqiuti/
- https://fanqiangjichang.cc/brands/shandianshu/
- https://fanqiangjichang.cc/brands/liulianyun/
- https://fanqiangjichang.cc/brands/shenxingjiasu/

## 二、机场SSR（https://jichangssr.vip）扫描详情

### 2.1 robots.txt
```text
User-agent: *
Allow: /
Disallow: /404
Disallow: /404.html

Sitemap: https://jichangssr.vip/sitemap.xml
Sitemap: https://jichangssr.vip/sitemap-index.xml
```

### 2.2 Sitemap 检查
- `https://jichangssr.vip/sitemap.xml` → HTTP 200 | 子 Sitemap: 0 | URL 数: 104 | 错误: None
- `https://jichangssr.vip/sitemap_index.xml` → HTTP None | 子 Sitemap: 0 | URL 数: 0 | 错误: HTTP Error 404: Not Found
- `https://jichangssr.vip/sitemap-index.xml` → HTTP 200 | 子 Sitemap: 1 | URL 数: 0 | 错误: None
- `https://jichangssr.vip/sitemap-0.xml` → HTTP 200 | 子 Sitemap: 0 | URL 数: 104 | 错误: None

### 2.3 实际访问页面列表
| URL | HTTP | Title | H1 | Table 数 | 图片数 | 内链数 |
|---|---|---|---|---|---|---|
| https://jichangssr.vip/ | 200 | 机场推荐与机场排行榜 - 稳定机场、靠谱机场及深度评测 \| 机场SSR | 机场推荐与机场排行榜：稳定、靠谱、高性价比机场深度评测 | 1 | 22 | 79 |
| https://jichangssr.vip/recommend/ | 200 | 2026 机场推荐指南 - 稳定机场、性价比机场、专线与月付机场选择 - 机场SSR | 机场推荐指南：如何选择适合自己的机场服务 | 1 | 12 | 51 |
| https://jichangssr.vip/ranking/ | 200 | 2026 机场排行榜 - 稳定机场、性价比机场、专线与月付机场横向对比 - 机场SSR | 机场排行榜：主流机场品牌资料与综合对比 | 1 | 24 | 46 |
| https://jichangssr.vip/airports/ | 200 | 机场品牌目录｜基础设施、套餐与协议索引 - 机场SSR | 机场品牌大全：12家机场品牌资料与套餐信息 | 0 | 12 | 63 |
| https://jichangssr.vip/knowledge/ | 200 | 机场知识库 - 机场基础知识、SSR协议、Clash教程与网络技术百科 \| 机场SSR | 机场知识库：机场基础知识、代理协议、客户端教程与线路百科 | 0 | 0 | 57 |
| https://jichangssr.vip/knowledge/airport/ | 200 | 机场基础知识百科 - 机场概念、节点、订阅、倍率与套餐选购指南 \| 机场SSR | 机场基础知识：从基本概念、节点订阅到套餐倍率与选购判断 | 0 | 0 | 43 |
| https://jichangssr.vip/knowledge/protocol/ | 200 | 代理协议百科 - SSR、Shadowsocks、V2Ray、VLESS、REALITY、Trojan与Hysteria2详解 \| 机场SSR | 代理协议百科：SSR、Shadowsocks、VLESS、REALITY、Trojan 与 Hysteria2 技术解析 | 0 | 0 | 43 |
| https://jichangssr.vip/knowledge/clients/ | 200 | 第三方代理客户端教程 - Clash Verge Rev、Mihomo、Shadowrocket与sing-box配置指南 \| 机场SSR | 第三方客户端教程：Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 全平台指南 | 0 | 0 | 45 |
| https://jichangssr.vip/knowledge/subscribe/ | 200 | 机场订阅与配置知识 - 订阅链接、规则分流、订阅转换与TUN模式详解 \| 机场SSR | 订阅与配置知识：机场订阅机制、节点切换、代理规则与 TUN 模式指南 | 0 | 0 | 41 |
| https://jichangssr.vip/knowledge/network/ | 200 | 机场线路与网络技术 - IEPL、IPLC、CN2 GIA、BGP中转、延迟与丢包解析 \| 机场SSR | 机场线路与网络技术：IEPL、IPLC、CN2 GIA、BGP 中转与晚高峰性能原理 | 0 | 0 | 43 |
| https://jichangssr.vip/knowledge/troubleshooting/ | 200 | 机场故障排查指南 - 节点连接失败、订阅更新失败、DNS异常与流量异常解决 \| 机场SSR | 故障排查知识库：节点超时、连接失败、DNS 异常与客户端报错系统诊断 | 0 | 0 | 43 |
| https://jichangssr.vip/faq/ | 200 | 机场常见问题大全 - 机场选择、套餐购买、SSR订阅与客户端教程 \| 机场SSR | 机场常见问题 FAQ：机场选择、套餐购买、订阅配置与故障排查 | 0 | 0 | 93 |
| https://jichangssr.vip/about/ | 200 | 关于机场SSR - 机场推荐、品牌评测与网络技术知识平台 | 关于机场SSR：专注机场推荐、品牌评测与网络技术知识 | 0 | 0 | 28 |
| https://jichangssr.vip/plans/ | 200 | 机场套餐价格大全：月付、年付与一次性套餐对比 - 机场SSR | 机场套餐价格对比：月付、年付与流量成本分析 | 1 | 33 | 39 |
| https://jichangssr.vip/compare/ | 200 | 机场品牌横向对比中心 - 价格、流量、线路、协议与 AI 解锁对比 - 机场SSR | 机场品牌横向对比中心 | 0 | 0 | 27 |
| https://jichangssr.vip/contact/ | 200 | 联系我们 - 内容纠错、品牌资料更新与合作咨询 - 机场SSR | 联系机场SSR：内容纠错、资料更新与合作咨询 | 0 | 0 | 33 |
| https://jichangssr.vip/airports/bianyuan-jiedian/ | 200 | 边缘节点（EdgeNova）评测 - 套餐价格、全线 IPLC 专线与优惠码 - 机场SSR | 边缘节点（EdgeNova）深度评测 | 2 | 4 | 50 |
| https://jichangssr.vip/airports/jilianyun/ | 200 | 极连云（JilianCloud）评测 - 套餐价格、全线 IPLC 专线与优惠码 - 机场SSR | 极连云（JilianCloud）深度评测 | 2 | 4 | 50 |
| https://jichangssr.vip/airports/guangnianti/ | 200 | 光年梯（Lightyear）评测 - 套餐价格、全线 IPLC 专线与优惠码 - 机场SSR | 光年梯（Lightyear）深度评测 | 2 | 4 | 50 |
| https://jichangssr.vip/articles/airport-buying-guide/ | 200 | 机场怎么选？2026 稳定机场判断标准、倍率规则与购买前检查清单 - 机场SSR | 机场怎么选？2026 稳定机场判断标准、倍率规则与购买前检查清单 | 0 | 0 | 48 |

### 2.4 未覆盖页面（共 84 个，节选前 15 个）
- https://jichangssr.vip/airports/dalaoyun/
- https://jichangssr.vip/airports/huanqiuti/
- https://jichangssr.vip/airports/kexinyun/
- https://jichangssr.vip/airports/kuaili/
- https://jichangssr.vip/airports/liulianyun/
- https://jichangssr.vip/airports/shandianshu/
- https://jichangssr.vip/airports/shenxing-jiasu/
- https://jichangssr.vip/airports/sujie/
- https://jichangssr.vip/airports/yunjiexian/
- https://jichangssr.vip/articles/
- https://jichangssr.vip/articles/airport-pricing-multiplier-guide/
- https://jichangssr.vip/articles/edgenova-deep-review/
- https://jichangssr.vip/articles/iepl-iplc-routing-analysis/
- https://jichangssr.vip/articles/proxy-protocol-evolution/
- https://jichangssr.vip/articles/ssr-subscription-guide/
