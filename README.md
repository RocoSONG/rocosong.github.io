<div align="center">

# 宋子昂 · Song Ziang

**Personal Portfolio · Liquid Glass Edition**

*把复杂的业务问题，打磨成安静而可靠的智能系统。*

[![Live Site](https://img.shields.io/badge/Live-rocosong.github.io-3e72a8?style=flat-square)](https://rocosong.github.io/)
[![Zero Build](https://img.shields.io/badge/Architecture-Zero%20Build%20Static-3f8a78?style=flat-square)](#项目结构)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20ES%20Modules-5c758d?style=flat-square)](#项目结构)
[![Hosted on](https://img.shields.io/badge/Deploy-GitHub%20Pages-6d788c?style=flat-square)](https://rocosong.github.io/)

[访问线上主页 ↗](https://rocosong.github.io/) · [GitHub 主页](https://github.com/RocoSONG) · [增长罗盘 Demo ↗](https://rocosong.github.io/northstar/)

</div>

---

## 关于本站

这是 **宋子昂（Song Ziang）** 的个人主页源码仓库，托管于 **GitHub Pages**，采用 **零构建、无框架依赖** 的纯前端架构（原生 HTML5 + CSS3 + ES6+ JavaScript）。

页面整体遵循 **Apple 风格低饱和流体玻璃（Liquid Glass）** 美学与人文排版：
- **双主题切换**：极昼雾玻（Sunlit Crystal Pearl） / 静夜墨玻（Obsidian Glass），支持本地记忆
- **双中文字体切换**：顶部导航 **「宋 / 楷」** 一键切换典雅宋体（`Noto Serif SC`）与温润楷体，搭配 `Plus Jakarta Sans` 舒展英文/数字与 `Newsreader` 斜体署名
- **高性能合成优化**：避免重度嵌套模糊滤镜与全屏 SVG 噪点，抽屉面板采用独立不透明滚动层并内置 Windows 鼠标滚轮惯性阻尼平滑

---

## 核心交互亮点

| 交互模块 | 功能体验 |
| --- | --- |
| **`⌘K` / `/` Spotlight 指令面板** | 实时模糊搜索经历、项目、外链，一键切换主题 / 字体 / 复制联系方式（支持键盘上下键、`Enter` 与 `Esc`） |
| **首屏三态交互卡片** | 在 **「此刻」**（当前构建）、**「轨迹」**（2022–2026 时间轴节点）与 **「名片」**（Wallet 风格快捷名片）之间自由切换 |
| **Ask Ziang 互动名片助手** | 右下角悬浮迷你问答，点击预设问题即可流式打字机回复，并附带直达详情 / Demo / 复制按钮 |
| **FDE 四大架构节点探索** | 点击「深圳布宜诺创新科技」卡片内的 `01–04` 模块，实时切换数据流链路与核心设计说明 |
| **Prompt Architect 交互演示** | 切换 3 个真实业务场景，直观体验「原始需求 → 模糊检测与动态追问 → 结构化指令输出」闭环 |
| **A/B Lift 与显著性测算器** | 拖动对照组转化率、实验组转化率与样本量滑块，实时计算相对 Lift、z 统计量、双侧 p 值与决策建议 |
| **技能图谱「能力溯源」** | 点击任意技能胶囊（如 `A/B Test`、`LLM API`、`Agent Workflow`），展开对应应用经历并一键跳转详拆 |
| **细节微交互** | 弹性滑动胶囊导航、顶部滚动进度细线、背景流体光晕与空白区域点击水玻涟漪、卡片指针跟随高光、灵动岛式复制提示 |

---

## 收录的代表项目

| 项目 | 简介 | 链接 |
| --- | --- | --- |
| **组织发展（HR）智能工作台** | 深圳布宜诺创新科技 FDE 实习工程交付，打通 Moka / 钉钉 / 企业邮箱与隐私优先本地 OCR | [GitHub（私有）](https://github.com/RocoSONG/FDE-SaaS-project) |
| **“增长罗盘” Northstar** | AI 用户增长 Copilot，内嵌 Lift 预估与 A/B 统计检验，全栈部署可交互 Demo | [在线体验 ↗](https://rocosong.github.io/northstar/) · [源码](https://github.com/RocoSONG/northstar) |
| **Prompt Architect** | Claude Code Skill，通过动态追问将模糊需求转化为可执行 AI 编程提示词 | [源码](https://github.com/RocoSONG/prompt-architect) |

---

## 项目结构

```text
rocosong.github.io/
├── .nojekyll       # 禁用 Jekyll 处理，直接托管纯静态资源
├── index.html      # 页面语义结构、导航胶囊、三态卡片、⌘K 面板与迷你问答容器
├── styles.css      # 流体玻璃视觉系统、双主题/双字体变量、响应式布局与动画
├── data.js         # 结构化个人资料、实习、项目、时间轴、能力溯源与问答数据
├── app.js          # 流体画布、涟漪、导航胶囊、交互演示、A/B 计算器与 Spotlight 逻辑
└── README.md       # 仓库说明文档
```

---

## 本地预览与更新

本站无需 `npm install` 或任何构建步骤，使用任意静态 HTTP 服务打开即可（因 `app.js` 使用 ES Modules，请通过本地服务访问而非直接双击 `index.html`）：

```bash
# Python 3
python -m http.server 8090

# 或 Node.js
npx serve -l 8090 .
```

打开浏览器访问 `http://127.0.0.1:8090/` 即可预览。修改文案与经历只需编辑 `data.js`，并同步更新 `index.html` 与 `app.js` 中的 `?v=...` 版本参数即可自动穿透 GitHub Pages 浏览器缓存。

> 旧版网站已完整备份于分支 [`legacy-backup-20261222`](https://github.com/RocoSONG/rocosong.github.io/tree/legacy-backup-20261222)。

---

## 联系与交流

- **Email**：`sza20040918@outlook.com`
- **GitHub**：[@RocoSONG](https://github.com/RocoSONG)
- **Live**：[https://rocosong.github.io/](https://rocosong.github.io/)

---

<div align="center">
<sub>© 2026 宋子昂 · Song Ziang · Built with restraint, clarity &amp; Liquid Glass</sub>
</div>
