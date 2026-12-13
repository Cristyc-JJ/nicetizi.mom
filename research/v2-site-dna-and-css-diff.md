# 好梯子（nicetizi.mom）V2.0 Site DNA、CSS 与首页结构差异报告

## 一、全新 Site DNA 设计规范
- **设计定位**：现代编辑部 × 网络选购杂志 × 数据资料门户
- **色彩体系**：
  - 暖白纸感背景：`#F6F5F0`（`--ed-bg`）
  - 纯白 / 浅灰白内容面：`#FFFFFF` / `#FAF9F5`
  - 墨黑主文字：`#202320`（`--ed-ink`）
  - 灰绿次级文字：`#727872`（`--ed-muted`）
  - 朱红橙主强调：`#E45138`（`--ed-vermilion`）
  - 低饱和灰绿辅助色：`#718577`（`--ed-sage`）
  - 细线边框与极简圆角：`#E0DDD5` / `#C9C5BA`，圆角 `2px–4px`，取消厚重阴影与发光边框。

## 二、新旧 CSS 差异（已删除 vs 已重写）
- **已完全删除的旧 CSS 类与变量**：`--navy-950`、`--gold-500`、`.jcn-hero-wrap`、`.jcn-hero`、`.hero-brand-strip`、`.hero-brand-card`、`.quick-nav-bar`、`.quick-pill`、`.decision-box`、`.brand-card-featured`。
- **已彻底重写的独立 CSS 模块**：
  - `src/styles/tokens.css`（V2.0 纸感杂志 Design Tokens）
  - `src/styles/global.css`（全局排版与容器）
  - `src/styles/layout.css`（单层编辑式顶栏、移动抽屉、杂志页脚）
  - `src/styles/components.css`（按钮、标签、数据表格、Logo 框、提示框）
  - `src/styles/pages/home.css`（双栏非对称 Hero、唯一主推专题、02–12 索引行、六步选购网格）
  - `src/styles/pages/article.css`（74ch 阅读栏 + 吸顶目录）
  - `src/styles/pages/brand.css`（品牌档案页头部与参数表）

## 三、完全重做的独立组件
- `EditorialHeader.astro`（单层 9 项导航 + 搜索，无二级胶囊栏，Logo 旁无域名大徽章）
- `EditorialHero.astro`（左 60% 编辑标题与双按钮 + 右 40% 原创网络关系 SVG 插画）
- `FeaturedBrandFeature.astro`（边缘节点唯一主推编辑专题，白底朱红顶线）
- `BrandIndexList.astro`（02–12 号品牌白底细线索引列表，替代彩色卡片墙）
- `SelectionGuide.astro`（六步横向选购路径，替代四列彩色卡片）
- `PlanComparisonTable.astro`（10 列专业资料对比表，月付/年付/一次性严格分列）
- `EditorialArticleList.astro`、`KnowledgeSection.astro`、`EditorialFooter.astro`
