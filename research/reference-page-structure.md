# 参考网站页面结构与 URL 分析（Reference Page Structure）

## 一、URL 结构对比

| 模块 | 买机场 | 机场雷达 | 墙外机场 | 机场 SSR | 好梯子（nicetizi.mom）规划 |
|---|---|---|---|---|---|
| 首页 | `/` | `/` | `/` | `/` | `/` |
| 梯子推荐总览 | `/airport-recommend/` | `/tizi-tuijian.html` | `/recommend/` | `/recommend/` | `/tizi-tuijian/` |
| 排行榜 | `/airport-ranking/` | `/` | `/ranking/` | `/ranking/` | `/ranking/` |
| 稳定/便宜/性价比 | `/stable-airport/` 等 | - | `/ranking/stable/` 等 | `/ranking/` | `/stable-tizi/` `/cheap-tizi/` `/value-tizi/` |
| 品牌档案列表 | `/reviews/` | `/reviews/index.html` | `/brands/` | `/airports/` | `/brands/` |
| 品牌详情页 | `/reviews/<slug>/` | `/reviews/<slug>.html` | `/brands/<slug>/` | `/airports/<slug>/` | `/brands/<slug>/` |
| 套餐价格 | `/compare/` | `/topics/recommend.html` | `/plans/` | `/plans/` | `/plans/` |
| 客户端中心 | `/tutorials/` | `/topics/client.html` | `/knowledge/` | `/knowledge/clients/` | `/clients/` |
| 线路知识 | `/knowledge/` | - | `/knowledge/` | `/knowledge/network/` | `/lines/` |
| AI 与流媒体 | - | - | - | - | `/ai-network/` `/streaming/` |
| 知识库 | `/knowledge/` | `/articles/index.html` | `/knowledge/` | `/knowledge/` | `/knowledge/` |
| 故障排查 | `/tutorials/` | `/alerts.html` | `/knowledge/` | `/knowledge/troubleshooting/` | `/troubleshooting/` |
| FAQ | - | `/faq.html` | `/faq/` | `/faq/` | `/faq/` |

## 二、导航与内链规律
1. 顶部一级导航控制在 8–10 个核心栏目，避免链接过多导致移动端拥挤；高频关键词入口放在二级快捷条。
2. 品牌详情页必须与套餐表、客户端教程、线路百科双向互链，形成主题集群（Topic Cluster）。
3. 所有品牌详情页统一采用 `/brands/<slug>/` 扁平语义路径，无 `.html` 后缀，便于 Astro 静态生成与规范化 Canonical。