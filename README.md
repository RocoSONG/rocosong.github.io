<div align="center">

# 宋子昂 · Song Ziang

**AI 应用工程师（FDE） · AI 产品经理 · 数据驱动增长**

*把复杂的业务问题，打磨成安静而可靠的智能系统。*

[![Portfolio](https://img.shields.io/badge/Portfolio-rocosong.github.io-3e72a8?style=flat-square)](https://rocosong.github.io/)
[![HKU](https://img.shields.io/badge/HKU-MSc%20Geospatial%20Data%20Science-3f8a78?style=flat-square)](#教育背景)
[![Focus](https://img.shields.io/badge/Focus-FDE%20%C2%B7%20AI%20Agent%20%C2%B7%20Growth-5c758d?style=flat-square)](#核心能力)
[![Email](https://img.shields.io/badge/Email-sza20040918%40outlook.com-6d788c?style=flat-square)](mailto:sza20040918@outlook.com)

[访问完整交互主页 ↗](https://rocosong.github.io/) · [GitHub](https://github.com/RocoSONG) · [增长罗盘 Demo ↗](https://rocosong.github.io/northstar/)

</div>

---

## 关于我

你好，我是**宋子昂**。本科毕业于**宁波诺丁汉大学数学与应用数学**，目前攻读**香港大学地理空间数据科学硕士**。

我的核心优势在于把 **「数学统计底座 × AI 产品规则设计 × FDE 全栈工程交付」** 串联成完整闭环：既能拆解业务规则、设计 PRD / 漏斗 / A/B 实验与评测集，也能亲手将 LLM Agent、本地 OCR、跨系统工作流与前后端应用稳定交付到真实业务场景中。

---

## 目前正在做

### 深圳布宜诺创新科技 · AI 应用工程师（FDE 方向）实习生

深入企业组织发展（HR）真实作业流，端到端构建并持续迭代 **组织发展（HR）智能工作台**（`tool-hr-v2`）：

- **全链路流程与四层建模**：打通 **Moka 招聘、钉钉 OA / 通讯录 / 考勤 / 年假 / Stream 机器人与企业邮箱**，围绕「人员 — 任职段 — 流程 — 档案」覆盖入职、常规离职、实习生离职专属流及协商离职全周期。
- **隐私优先的混合 AI 架构**：证件与工资截图通过本地 OCR（`tesserocr` / `pypdf` / `pypdfium2`）解析，**敏感原件绝不外发外部大模型**；DeepSeek 仅受控辅助钉钉回复语义解析、工作交接整理与协商复盘，关键节点保留人工核对兜底。
- **自动化文档与安全交付**：基于 React 19 + TypeScript + Node.js + FastAPI + SQLite 实现多主体合同与保密协议自动排版（Word/PDF）、可编辑 Excel 报表、动态人员配置乐观锁（`revision` → HTTP `409`）与 SHA-256 交付校验。
- 相关仓库：[FDE-SaaS-project](https://github.com/RocoSONG/FDE-SaaS-project)（私有仓库，目前同步至正式基线 **`v1.544`**）

---

## 过往实习经历

| 时间 | 公司 | 岗位 | 核心成果 |
| --- | --- | --- | --- |
| `2026.5 — 2026.8` | **三顿半咖啡** | **AI 产品经理** | 主导小程序客服 Agent 规划、规则矩阵与 PRD 拆解，建立评测集与 UAT 验收机制；操盘「新品尝鲜」带来数万级 GMV 增量，落地库存动销看板完成 **2000+ 件**清仓 |
| `2025.5 — 2025.8` | **京东零售** | **平台产品运营** | 独立闭环 618 PLUS 拉新项目（转化率达 **5%**）；从 0 到 1 搭建「每周爆款」频道，周均 GMV **120 万+**、CTR 由 `2.1%` 提升至 `3.4%`；编写 AI 选品 Skill 并自动化开卡礼监测 |
| `2024.6 — 2024.8` | **MGCC 众引传播** | **解决方案** | 结合 Python/R 与 LLM 辅助跨行业研究，支撑 **3 个**项目立项；从 0 到 1 落地小红书搜索广告（管理预算 **50 万**），推动核心指标 CPE/CPM 下降 **40%** |

---

## 独立开发项目

### 「增长罗盘」Northstar — AI 用户增长 Copilot
`2026.6 — 2026.9` · [在线体验 ↗](https://rocosong.github.io/northstar/) · [GitHub 源码](https://github.com/RocoSONG/northstar)

- 将增长策略策划、执行上线与效果复盘产品化，单次实验策划周期由 **7 天缩短至 1 小时**。
- 内嵌「基线 + Lift」预估模型与 A/B 测试统计检验（自动计算差异、t 值与 p 值），基于 GitHub Pages + Vercel Serverless 全栈交付并支持多级降级与超时重试。

### Prompt Architect — 提示词工程自动生成与优化 Skill
`2026.2 — 2026.8` · [GitHub 源码](https://github.com/RocoSONG/prompt-architect)

- 基于 Claude Code Skill 搭建「需求采集 → 模糊度检测 → 动态追问 → 结构化输出 → 反馈优化」闭环，测试中单次任务成功率提升 **80%**。
- 沉淀输出 Schema、校验规则、失败案例与场景模板，支持版本化评测与快速复用。

---

## 教育背景

- **香港大学（理学硕士）** · 地理空间数据科学 ｜ `2026.9 — 2027.11`（在读）
  - 核心课程：机器学习、深度学习、空间统计学、空间数据科学与云计算、数据处理与时空分析
- **宁波诺丁汉大学（理学学士）** · 数学与应用数学 ｜ `2022.9 — 2026.7`（已毕业）
  - 核心课程：统计模型方法论、科学计算与数值分析、随机模型、复变函数、数学分析、优化理论

### 竞赛荣誉
- **全国一等奖** · 2024 全国商业精英挑战赛（`2023.12 — 2024.11`）
- **湖南省一等奖** · 2024 “互联网+”创新创业大赛（`2023.5 — 2024.10`）
- **华东区域优胜奖** · 2024 IMA 管理会计案例大赛（`2024.2 — 2024.9`）

---

## 核心能力

- **AI 产品**：LLM API · Prompt Engineering · Agent Workflow · 意图识别 · 动态追问 · 结构化输出 · 知识库构建 · 测试集与评测 · 异常兜底
- **产品运营**：需求拆解 · 用户调研 · 用户分层 · 智能选品 · 增长实验 · 漏斗分析 · 指标体系 · PRD · UAT · SOP · 跨部门协同 · 数据复盘
- **数据分析**：SQL · Python · R · pandas · Tableau · A/B Test · t 检验 · 数据清洗 · 可视化看板 · 自动化监测与复盘
- **工程交付**：React 19 / TypeScript · FastAPI · Node.js · SQLite · Claude Code Skill · Serverless · REST API · Git · 工作流自动化 · 降级与重试机制

---

## 联系我

欢迎交流 **AI 应用工程（FDE）**、**AI Agent 产品设计**、**工作流工程化** 或 **数据驱动增长** 相关机会与合作：

- **个人主页**：[https://rocosong.github.io/](https://rocosong.github.io/)
- **Email**：`sza20040918@outlook.com`
- **GitHub**：[@RocoSONG](https://github.com/RocoSONG)

---

<div align="center">
<sub>本仓库同时托管 <a href="https://rocosong.github.io/">rocosong.github.io</a> 个人主页静态源码 · © 2026 宋子昂 · Song Ziang</sub>
</div>
