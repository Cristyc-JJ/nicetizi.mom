# V2.0 移动端与十视口真实浏览器验收报告（Mobile Audit Report）

测试地址：`http://127.0.0.1:4323/`、`/brands/bianyuanjiedian/`、`/knowledge/plans-lines/how-to-calc-cost-per-gb/`  
验证方式：真实无头浏览器 `page.setViewportSize({ width, height: 800 })` + 横向滚轮测试（`htmlXAfterScroll`）。

| 视口 (px) | `htmlWidth` (px) | `htmlXAfterScroll` | 横向溢出 | 状态 |
|---|---|---|---|---|
| 320 | 305 | 0 | false | **PASS** |
| 360 | 345 | 0 | false | **PASS** |
| 375 | 360 | 0 | false | **PASS** |
| 390 | 375 | 0 | false | **PASS** |
| 430 | 415 | 0 | false | **PASS** |
| 768 | 753 | 0 | false | **PASS** |
| 1024 | 1009 | 0 | false | **PASS** |
| 1280 | 1265 | 0 | false | **PASS** |
| 1440 | 1425 | 0 | false | **PASS** |
| 1920 | 1905 | 0 | false | **PASS** |

- **375px 移动端交互**：`#ed-menu-toggle` 正常展开/收起 `#ed-mobile-drawer`；`.ed-table-wrap`（328px）内 `942.81px` 宽表格可横向滚动而页面无溢出。
- **12 家品牌 Logo**：全部 12/12 `.webp` Logo 返回 HTTP 200 且正常显示。
- **实时截图路径**（浏览器沙盒）：
  - 桌面首页 Hero & 导航：`C:\Users\Administrator\.gemini\antigravity\brain\9f7fe7de-f327-4967-9166-81afec1bff73\browser_sandbox\screenshots\step_2_shot_1.png`
  - 唯一主推边缘节点专题：`C:\Users\Administrator\.gemini\antigravity\brain\9f7fe7de-f327-4967-9166-81afec1bff73\browser_sandbox\screenshots\step_7_shot_2.png`
  - 品牌索引列表：`C:\Users\Administrator\.gemini\antigravity\brain\9f7fe7de-f327-4967-9166-81afec1bff73\browser_sandbox\screenshots\step_7_shot_3.png`
  - 六步选购与套餐表：`C:\Users\Administrator\.gemini\antigravity\brain\9f7fe7de-f327-4967-9166-81afec1bff73\browser_sandbox\screenshots\step_7_shot_5.png`
  - 375px 移动端 Hero/菜单/表格：`step_12_shot_1.png`、`step_12_shot_2.png`、`step_16_shot_1.png`
  - 文章详情与品牌页：`step_16_shot_2.png`、`step_16_shot_3.png`
