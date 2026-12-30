# AGENTS.md — 开发者与 AI Agent 行为规范

本文档定义在 `E:\orca\little-game`（《跨境幸存者 2077》）仓库中开展任何开发、调试、重构或打包任务时**必须遵守的规则**。接手本项目的 Agent 应先阅读本文件，再阅读 `STATUS.md`、`DECISIONS.md` 与 `GAME_DESIGN.md`。

---

## 1. 目录结构与版本隔离铁律

- 本仓库采用**按大版本分目录并完整保留历史可玩版**的策略：
  - 根目录：`play.html` / `index.html` / `game.js`（V1 初版）及共享资源 `arena.png`、`hangar.png`
  - `v2/` ～ `v7/`：历史版本，**严禁随意覆盖或破坏**
  - `v8/`：**当前唯一主开发目录（V8.0 · 霓虹觉醒）**
- 所有新功能、数值调优与 Bug 修复默认只在 `v8/` 中进行，除非用户明确指定修改旧版本。
- **Git 写入限制**：未经用户明确要求，**不要执行 `git commit` 或 `git push`**。V7 音效重构与 V8.2 均已本地归档，推送远端须经用户明确确认。

---

## 2. 技术栈与无构建架构约束

`v8/` 为**零后端、零框架、零打包器（纯原生 HTML + CSS + ES6 JS + Canvas 2D / WebGL 批处理 + Web Audio API）**的离线单文件网页游戏。

### 脚本加载顺序（`v8/index.html`）
17 个脚本共享全局作用域，**严格依赖以下加载顺序**，不可随意调换：
1. `neon.js`（V8 规模倍率、库存预测、全息结算卡队列、驾驶舱、Boss 动态战力/阶段护盾、屏边动态路标、主线阶段目标与支线赏金、轻量 3A 昼夜氛围与速度线、爆单核心、怪物图鉴）
2. `game.js`（全局常量、三机甲/武器/义体/运营卡定义、伤害与出单循环、主循环 `frame`）
3. `render.js`（图集合成 `atlas`、WebGL 小怪批处理、`window.bugSprite8` 透明精灵导出、主角与特效绘制）
4. `overdrive.js`（刷怪、怪潮、连杀、大招、空间网格碰撞、语音）
5. `cast.js`（9 类角色语录、新闻、63 个紧急决策原始池、成就与扩展运营卡）
6. `office.js`（物流报价 `quote3`、杂费 `fee`、30+ 运营事件效果 `apply3`）
7. `director.js`（在途入库、现场任务、竞对机甲、自动补货 `flight3`）
8. `builds.js`（18 种义体、升级选卡 `offer4/panel4`、义体被动、机甲外饰）
9. `explore.js`（大地图区域、设施生成、雷达小地图、点位交互 `modal4`）
10. `deals.js`（7 类服务商与 6 档品质、黑帽交易、节日事件、地图主循环 `tick4`）
11. `payday.js`（5 种模式、发薪日结算、职业生涯、存档/导档、键盘控制 `onkeydown`，末尾执行 `home()`）
12. `war.js`（6 大 BSR 守护者 + 隐藏 Boss 独立决斗、部件拆解、激光/购物车机制）
13. `city.js`（12 项跨局个人资产、城市建筑事件、商战 4 波）
14. `season.js`（扩展 35 条三选一事件、BSR 排名算法、美西昼夜转化、Pending 订单、HUD 更新）
15. `samples.js`（内联 CC0 Base64 音效样本库）
16. `soundtrack.js`（赛博重工业 Web Audio 母带总线、合成器动态 BGM、武器/Boss/神话音效）
17. `empire.js`（人才市场与 2 座同存高频刷新、阿星 55 击破成长与事件化 HR 审批、同事刮刮乐/挖角/回归动态引擎、18 条羁绊/神话进化、10 种动态词缀精英）

### 核心全局状态对象
- `s`：单局战斗与财务态（时间、血量、资金、库存 `s.stock`、FIFO 批次 `s.lots`、武器/义体/卡、敌人与弹丸）
- `p`：玩家坐标、血量、朝向
- `v`：经营扩展态（`v.rate` 转化、`v.ads` 广告系数、`v.buy` 采购、`v.ship` 物流、`v.damage` 火力、`v.margin` 溢价、`v.rank` BSR、`v.team` 员工、`v.cards8` 结算卡队列等）
- `office`：事件计时器 `office.until`、物流主批次 `office.ship`、发票 `office.invoice`、杂费 `office.bill`
- `career5`：跨局持久生涯数据（个人人民币财富、工位等级、资产列表、历史工资单、通关记录）

---

## 3. 打包规范与图片内联坑点

- 单文件打包命令：`node v8/pack.cjs`，产物为 `v8/play.html`（双击即可离线运行）。
- **重要坑点**：`v8/pack.cjs` 当前对 8 张 PNG 使用 `html.replace(name, ...)`（**仅替换首次出现**）。
  - 严禁在 `neon.css`、`index.html` 或新增 JS 中再次直接写 `'bugs.png'`、`'boss.png'` 等文件名；
  - 若 UI 需要复用贴图，请直接引用已加载的 `Image.src`（如 `bossSheet.src`）或运行时导出的透明精灵（如 `window.bugSprite8`），既避免打包漏替换，也不增加 `play.html` 体积。
- 离线试玩压缩包统一输出到 `E:\CodexWorkspace\Transfers\LittleGame-V8\`，每次命名使用独立后缀（保留旧包不覆盖），包含 `play.html`、`README.txt`、`ATTRIBUTION.md`、`操作说明.txt` 四个文件。

---

## 4. 轻量化、画质与音效红线

- **轻量化网页定位**：不要引入重型 3A 渲染管线、后处理或复杂物理；画质**只保留一个平衡档位**，不加多档画质切换菜单。
- **控制渲染开销**：屏外敌人/粒子/弹丸跳过绘制；暂停与菜单界面避免空转重绘；场内「爆单核心」上限 6 个，粒子与爆炸光圈有上限保护。
- **音效方向**：必须保持**赛博重工业 / 机甲科幻风**（低频厚重、工业混响、侧链合成器 BGM）。
  - **严禁重新触发**高频刺耳的旧版叮叮样本：`impactMetal_light`、`confirmation`、`handleCoins`；
  - **不新增音效试听室**；
  - 警报类提示按分级只触发一次，避免高频连响。

---

## 5. 存档兼容与安全规范

- V8 使用独立 `localStorage` 键：`cb8run`、`cb8career`、`cb8badges`、`cbHighV8`。
- 给 `s`、`v`、`office`、`career5` 新增字段时，**必须保证旧版 V8 存档以及 V5/V6/V7 导入的 JSON 存档在缺少新字段时不报错、行为合理**（使用 `??=`、可选链或在 `setup7()` / `syncXP8()` 中兜底初始化）。
- 切勿削弱 `payday.js` 中 `import5()` 对原型污染（`__proto__` / `constructor` / `prototype`）、XSS 字符（`<` / `>`）、非有限数字与数组上限的校验。
- 新增暂停/全屏交互状态（`state`）时，必须同步检查：
  1. `onkeydown` 的数字键 / `Esc` / `R` / 快捷键路由；
  2. `checkpoint5()` 是否需要剔除不可序列化的函数回调引用（如 `actions: null`、`hrActions8: null`）；
  3. `pagehide` 自动存档白名单。

---

## 6. 修改后的必做验证清单

每次修改代码后，交付给用户前必须完成：
1. **语法检查**：对所有 `v8/*.js` 执行 `node --check`；
2. **重新打包**：执行 `node v8/pack.cjs` 生成最新 `v8/play.html`；
3. **无头浏览器实测**：加载打包后的 `v8/play.html`（而非只测 `index.html`），验证本次改动的功能断言 + 0 条控制台错误/未捕获异常；
4. **双端截图复查**：如涉及 UI/HUD/弹窗改动，必须分别在桌面（`1280×720`）和手机（`390×844`）视口截图并检查无重叠遮挡；
5. **文档与离线包同步**：涉及按键或玩法变化时同步更新 `v8/操作说明.txt`、`v8/README.txt` 与本套项目文档，并校验离线 zip 解压后的 SHA-256 哈希一致。
