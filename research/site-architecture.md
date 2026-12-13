# 网站信息架构设计（nicetizi.mom｜好梯子）

## 一、品牌与域名定位
- **中文品牌名称**：好梯子（不自行创造英文博客品牌名称）
- **正式域名**：`https://nicetizi.mom`
- **核心定位**：以「梯子推荐」为核心大词，覆盖稳定梯子、便宜梯子、性价比梯子、12 家品牌档案、套餐价格账本、客户端中心、线路知识、AI 与流媒体使用场景及知识库百科。
- **唯一主推品牌**：边缘节点（#01），其余 11 家按指定顺序（02–12）完整收录，不新增第二、第三主推。

## 二、一级导航（10 项）与二级快捷导航（8 项）
一级导航：
1. 首页 `/`
2. 梯子推荐 `/tizi-tuijian/`
3. 梯子排行榜 `/ranking/`
4. 品牌档案 `/brands/`
5. 套餐价格 `/plans/`
6. 客户端中心 `/clients/`
7. 线路知识 `/lines/`
8. 使用场景 `/ai-network/`（下拉含 `/streaming/`）
9. 深度评测 `/reviews/`
10. 知识库 `/knowledge/`（下拉含 `/troubleshooting/`、`/faq/`）

二级快捷关键词导航：
`梯子推荐` · `稳定梯子` · `便宜梯子` · `高性价比梯子` · `手机梯子` · `电脑梯子` · `Clash 梯子` · `机场推荐`

## 三、页面清单与 URL 规范
- 核心聚合页：`/`、`/tizi-tuijian/`、`/ranking/`、`/stable-tizi/`、`/cheap-tizi/`、`/value-tizi/`
- 品牌与评测：`/brands/`、`/brands/<12个slug>/`、`/reviews/`
- 价格与工具：`/plans/`、`/clients/`、`/lines/`、`/ai-network/`、`/streaming/`
- 百科与支持：`/knowledge/`、`/knowledge/<category>/<slug>/`（24 篇深度长文）、`/troubleshooting/`、`/faq/`
- 搜索引擎基础设施：`/robots.txt`、`/sitemap-index.xml`、`/rss.xml`、Pagefind 全站搜索 `/search/`
