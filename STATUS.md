# STATUS.md — 当前开发状态

> 最后更新：2026-12-30

## 1. 版本总览

- **当前开发版本**：**V8.0 · 霓虹觉醒**（位于 `v8/`）
- **当前阶段**：**功能完成 + 自动化验收通过，等待用户实机试玩反馈，尚未提交/推送 GitHub**
- **历史版本**：V1～V7 完整保留（其中 `v7/` 包含上一轮赛博重工业音效重构的本地未提交改动）

---

## 2. V8 已完成模块清单

| 模块 | 状态 | 核心文件 | 说明 |
|---|---|---|---|
| 赛博重工业音效引擎 | ✅ 已完成 | `v8/soundtrack.js`, `v8/samples.js` | 继承自 V7.1 重构，工业混响+饱和总线+侧链合成器 BGM，全面去叮 |
| 全息结算卡 & 经营驾驶舱 | ✅ 已完成 | `v8/neon.js`, `v8/neon.css` | 独立播报队列、前后属性对比、Tab 经营面板 + 最近 20 条结算日志 |
| 库存分级预警 & 智能补货 | ✅ 已完成 | `v8/neon.js`, `v8/office.js` | 近 15s 出库预测、20/10/5/0s 分级提醒、在途安全衔接判断 |
| 等级规模成长 | ✅ 已完成 | `v8/neon.js`, `v8/office.js` | 每级销量/补货量/整批费用 +4%（最高 ×3），单件采购价不涨 |
| 战斗视觉与 Boss 战升级 | ✅ 已完成 | `v8/neon.js`, `v8/war.js`, `v8/render.js` | 单一平衡画质、接触阴影、霓虹反射、Boss 登场演出、部件供能线、阶段护盾 |
| 升级曲线重构 + 爆单核心 | ✅ 已完成 | `v8/neon.js`, `v8/game.js`, `v8/overdrive.js` | 方案 1+3 非线性曲线、5/10/16/23 级进化、精英 22% / 怪潮先锋 14% 经验核心 |
| 63 事件全三选一 & 数字键 | ✅ 已完成 | `v8/cast.js`, `v8/season.js`, `v8/payday.js` | 9 类角色 63 事件 189 选项全部支持 1/2/3 选择与士气提示 |
| 阿星成长与 HR 审批系统 | ✅ 已完成 | `v8/empire.js`, `v8/payday.js`, `v8/neon.js` | 开局入职卡、进度展示、H 键按需办理专属审批卡、LV.7 预览、暂缓不重弹 |
| 轻量敌军 / 怪物图鉴 | ✅ 已完成 | `v8/neon.js`, `v8/render.js`, `v8/neon.css` | 8 基础怪（透明抠图精灵）+ 10 精英词缀 + 6 守护者头像 + 隐藏/月度首领 |
| **V8.1 体验与平衡升级** | ✅ 已完成 | `v8/neon.js`, `v8/war.js`, `v8/payday.js`, `v8/city.js`, `v8/game.js`, `v8/season.js` | 修复发薪日建筑失效与个人余额/豪车差额 Bug；Boss 动态战力匹配+递进难度；弹窗降频减半+建筑驻停防误触；新增 25 条事件与 8 张新梗卡 |
| **V8.2 目标路标与职场大更新** | ✅ 已完成 | `v8/neon.js`, `v8/game.js`, `v8/city.js`, `v8/empire.js`, `v8/office.js`, `v8/director.js`, `v8/season.js`, `v8/payday.js`, `v8/render.js` | 空格冲刺 0.2s 缓冲与防吞键；阿星放慢至 55 击破并取消 H 键事件化触发；宝箱 6s 静默保护；6 大豪宅售楼处；招聘中心高频刷新；屏边动态路标+主线/赏金任务；同事刮刮乐辞职回归动态引擎；卖家交流群 8 重盲盒；慢船海盗；乐捐/面子果实/多平台/代运营/二次画饼/误抓等全部新梗；轻量 3A 昼夜氛围、速度线、色散暴击与破防横幅 |
| 竖版战报 PNG & 新手文档 | ✅ 已完成 | `v8/neon.js`, `v8/操作说明.txt`, `v8/README.txt` | 本地导出 850×1450 高清战报；含简明中文操作说明 |

---

## 3. 离线交付包清单

位于 `E:\CodexWorkspace\Transfers\LittleGame-V8\`（旧包均已保留）：

| 文件名 | 大小 | 对应节点 |
|---|---:|---|
| `LittleGame-V8.zip` | ~27.0 MB | V8 首发版（全息结算、库存预警、等级成长、Boss 升级） |
| `LittleGame-V8-XP.zip` | ~27.0 MB | + 升级曲线 1+3 重构与爆单核心 |
| `LittleGame-V8-Events.zip` | ~27.0 MB | + 63 事件全三选一 + 《操作说明.txt》 |
| `LittleGame-V8-HR.zip` / `LittleGame-V8-20261230.zip` | ~27.0 MB | + 阿星 HR 审批系统 + 轻量敌军/怪物图鉴 |
| `LittleGame-V8.1-Challenge.zip` | ~27.1 MB | + 发薪日/余额 Bug 修复、Boss 动态难度递增、弹窗降频防误触 |
| **`LittleGame-V8.2-NeonPro.zip`**（最新） | **~27.1 MB** | **+ 空格冲刺手感修复、屏边路标与任务系统、6 大豪宅、高频招聘、同事刮刮乐变动、慢船海盗、全部新梗与轻量 3A 视觉** |

---

## 4. 当前 Git 状态

- **分支**：`main`（已做好本地分步干净 commit，工作区 clean；尚未 `git push` 至 `origin/main`）
  1. Commit 1：V7 赛博重工业音效引擎重构（`v7/empire.js`, `v7/game.js`, `v7/play.html`, `v7/soundtrack.js`）
  2. Commit 2：V8.2 完整可玩版（`v8/`）+ 7 份项目交接文档（`AGENTS.md` ～ `BUGS.md`）

---

## 5. 待办事项（Next Immediate Actions）

1. 用户实机试玩 V8.2（电脑端 + iOS Safari 端体验空格冲刺、动态 Boss 难度、屏边路标、招聘节奏与新梗）；
2. 如需推送 GitHub 并开启 GitHub Pages（让 iPhone 与同事点链接直接免安装开玩），执行 `git push origin main`；
3. 按试玩反馈做下一轮数值微调或开展 `ROADMAP.md` 中的 V8.3 / V9 迭代。
