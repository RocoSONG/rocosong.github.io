export const PROFILE = {
  name: "宋子昂",
  enName: "Song Ziang",
  tagline: "AI 应用工程 · Agent 产品设计 · 数据驱动增长",
  headline: "把复杂的业务问题，打磨成安静而可靠的智能系统。",
  summary:
    "目前于深圳布宜诺创新科技担任 AI应用工程师（FDE方向）实习生，搭建组织发展智能工作台。本科毕业于宁波诺丁汉大学数学与应用数学，目前攻读香港大学地理空间数据科学硕士；持续探索 LLM Agent、工作流工程化与增长实验的落地闭环。",
  email: "sza20040918@outlook.com",
  phone: "15173318729",
  github: "https://github.com/RocoSONG",
  currentRole: {
    company: "深圳布宜诺创新科技",
    role: "AI应用工程师（FDE方向）实习生",
    focus: "搭建组织发展智能工作台",
    period: "目前在职",
  },
};

export const METRICS = [
  {
    value: "120",
    suffix: "万+",
    label: "周均 GMV",
    detail: "京东 PLUS「每周爆款」从 0 到 1 搭建，点击率 2.1% → 3.4%",
    accent: "slate",
  },
  {
    value: "80",
    suffix: "%",
    label: "单次成功率提升",
    detail: "提示词工程自动生成与优化 Skill，多轮动态追问编排",
    accent: "sage",
  },
  {
    value: "7天→1h",
    suffix: "",
    label: "策划周期缩短",
    detail: "「增长罗盘」AI Copilot 将实验策略策划与执行产品化",
    accent: "titanium",
    raw: true,
  },
  {
    value: "40",
    suffix: "%",
    label: "CPE / CPM 下降",
    detail: "MGCC 众引传播 · 小红书搜索广告 50 万预算持续调优",
    accent: "slate",
  },
  {
    value: "5",
    suffix: "%",
    label: "拉新转化率",
    detail: "京东 618「钩子产品」全链路闭环，超额完成目标",
    accent: "sage",
  },
  {
    value: "2000",
    suffix: "+",
    label: "件清仓协同",
    detail: "三顿半咖啡库存动销看板联动供应链改善周转",
    accent: "titanium",
  },
];

export const EXPERIENCES = [
  {
    id: "bueno",
    company: "深圳布宜诺创新科技",
    role: "AI应用工程师（FDE方向）实习生",
    period: "目前在职",
    tag: "FDE · AI 工程交付",
    categories: ["ai", "product"],
    isCurrent: true,
    brief: "端到端构建并交付组织发展（HR）智能工作台（v1.416），打通 Moka、钉钉 OA/机器人与企业邮箱，集成隐私优先的本地 OCR、LLM 语义协同、合同自动生成及数字档案库。",
    highlights: ["入离职全链路闭环", "本地 OCR + LLM 协同", "Moka / 钉钉双向集成", "合同 PDF 与档案库", "220 项专项测试通过"],
    summary:
      "以 Forward Deployed Engineer（FDE）角色深入企业组织发展（HR）真实业务流，从 0 到 1 工程化搭建并持续迭代组织发展智能工作台（v1.416，含 315 个已核验业务文件）。基于 React 19 + TypeScript + Node.js + FastAPI + SQLite 架构，将招聘、审批、跨部门协作、合同签署、档案与报表统一收口到一个工作入口，并完成免安装 Windows 本地交付与完整工程交接。",
    stack: "React 19 · TypeScript · Vite 8 · Node.js · FastAPI · SQLite · python-docx · 本地 OCR · DeepSeek · cryptography",
    bullets: [
      {
        title: "入离职全链路流程与状态机工程化",
        desc: "把分散在 Moka 招聘、钉钉 OA / 通讯录 / 考勤 / 年假、企业邮箱与 Excel 的信息收口到同一人员流程：入职涵盖资料收集、压缩包解析、审核补交、部门确认、签约及放弃入职保密说明；离职支持普通与协商路径（含平均薪资与补偿测算、交接结算、员工核对、行政账号关闭反馈与收尾），并实现流程退回/重办与记录/档案解耦。",
      },
      {
        title: "隐私优先的混合 AI 架构（本地 OCR + 语义辅助 + 人机协同）",
        desc: "建立清晰的数据隐私边界：通过本地 OCR（图片与 PDF 解析管线）自动提取身份证、学生证、学历学位及工资截图中的可用字段，确保敏感原件不外发至外部大模型；仅将钉钉机器人文字回复交由 DeepSeek 做语义辅助解析，并严格受既定业务规则约束；对识别不清、匹配不唯一或接口失败的场景保留人工核对与补录兜底。",
      },
      {
        title: "跨平台集成与钉钉机器人双向协作",
        desc: "构建 Node.js 网关与钉钉桥接脚本层，打通 Moka 实时同步、企业发件邮箱及钉钉 OA、考勤、年假、通讯录与 Stream 机器人；将入职部门确认、离职信息核对、负责人同步与行政账号关闭通知推送到钉钉，并将符合规则的回复自动回写工作台状态，减少在聊天记录与表单之间反复切换。",
      },
      {
        title: "合同自动排版、数字档案库与可编辑报表",
        desc: "按人员类型与签约主体驱动 python-docx 模板引擎生成劳动合同、实习协议、解除协议、离职/实习证明等文档，支持在线字段修订与 Word/PDF 预览打印；建设按「入职/离职 → 一二级部门 → 员工档案」组织的资料库（支持历史档案独立导入、检索与时间筛选），并自动生成可继续编辑的人员增减登记总表与月度离职薪资确认 Excel。",
      },
      {
        title: "工程质量核验与免安装本地交付",
        desc: "采用 SHA-256 源码与合同资源清单保障交付一致性，结合 cryptography 实现附件保护与凭证隔离；沉淀合同/OCR 专项 62 项及机器人与 JS 逻辑 158 项测试通过（累计 220 项）。同时交付内置运行环境、启停脚本与备份校验工具的免安装 Windows 本地交接包及完整维护文档。",
      },
    ],
    modules: [
      { code: "01", name: "入离职工作流", desc: "Moka/OA 同步、审批回退与闭环" },
      { code: "02", name: "混合 AI 引擎", desc: "本地 OCR 隐私识别 + 语义回写" },
      { code: "03", name: "跨系统协作", desc: "钉钉机器人、考勤年假与邮件" },
      { code: "04", name: "档案与交付", desc: "合同 PDF、档案库与 Excel 报表" },
    ],
    skills: ["React 19 / TypeScript", "FastAPI", "Node.js", "SQLite", "本地 OCR", "DeepSeek", "钉钉机器人 / OA", "Moka API", "python-docx", "SHA-256 交付校验"],
    links: [
      {
        label: "GitHub 仓库（私有）",
        url: "https://github.com/RocoSONG/FDE-SaaS-project",
        kind: "private",
      },
    ],
  },
  {
    id: "saturnbird",
    company: "三顿半咖啡",
    role: "AI产品经理",
    period: "2026.5 — 2026.8",
    tag: "AI PM · Agent",
    categories: ["ai", "product"],
    brief: "主导客服 Agent 产品设计与规则建模，覆盖意图识别、推荐决策矩阵与评测验收，并协同产研完成工具迭代与业务转化闭环。",
    highlights: ["客服 Agent 规划", "评测集与 UAT 验收", "产研需求与风控", "数万级 GMV 增量"],
    summary:
      "以 AI 产品经理视角负责小程序客服 Agent 场景的需求规划、规则建模、评测验收与持续迭代，并协同营销工具风险控制及数据看板落地，实现产品与业务指标双闭环。",
    bullets: [
      {
        title: "客服 Agent 规划与规则建模",
        desc: "面向小程序咨询、顿点兑换与组合支付场景，完成余额、库存、券门槛及支付方式等业务规则 PRD 拆解；设计意图分类体系、槽位采集策略与“顿点+现金”可解释推荐决策矩阵，依据实时余额与库存状态输出最优兑换方案，并在信息不足时主动追问澄清。",
      },
      {
        title: "对话编排、评测集与上线验收",
        desc: "规划多轮对话状态流、知识库架构与核心 Prompt 规范，补齐低余额、库存不足、规则冲突等边界场景的澄清、兜底与转人工策略；牵头搭建典型问法评测集、UAT 与上线验收机制，基于未识别问题与转人工 Bad Case 持续迭代知识库与对话策略。",
      },
      {
        title: "营销产品迭代与风险控制",
        desc: "拆解小程序营销工具产品需求，建立覆盖权益配置、库存校验、订单状态与异常提示的验收 SOP；协同产研推进问题分级、核心功能修复与回归验收，规避客诉与资损风险并保障促销高峰稳定运行。",
      },
      {
        title: "数据驱动增长与库存协同",
        desc: "围绕“新品尝鲜”活动设计用户分层兑换权益、曝光位与流量转化方案，跟踪曝光至兑换支付全链路漏斗，带来数万级 GMV 增量；推动库存动销看板落地，联动供应链完成 2000+ 件清仓并改善库存周转。",
      },
    ],
    skills: ["PRD", "意图识别", "知识库构建", "测试集与评测", "异常兜底", "UAT", "漏斗分析"],
  },
  {
    id: "jd",
    company: "京东零售",
    role: "平台产品运营",
    period: "2025.5 — 2025.8",
    tag: "平台增长 · AI 选品",
    categories: ["product", "ai"],
    brief: "独立闭环 618 PLUS 拉新项目，从 0 到 1 打造「每周爆款」频道并搭建 AI 选品看板与自动化监测流。",
    highlights: ["转化率 5%", "周均 GMV 120万+", "CTR 2.1%→3.4%", "AI 选品 Skill"],
    summary:
      "在 618 大促高压节奏下，同时兼顾频道从 0 到 1 的业务增长与 AI 选品、自动化数据监测等效率工具建设。",
    bullets: [
      {
        title: "618 拉新项目闭环",
        desc: "独立负责 PLUS 会员“钩子产品”拉新项目，推进选品谈判、跨部门资源协调、优惠券配置、灰度发布及 A/B Test；依据实时转化漏斗定位流失环节并敏捷迭代，批量上线拉新产品后转化率达 5%，超额完成目标。",
      },
      {
        title: "“每周爆款”频道运营",
        desc: "从 0 到 1 搭建 PLUS 专属“每周爆款”频道，聚焦高销高评心智单品；基于曝光、点击和转化数据持续优化选品模型、排期策略与文案创意，叠加会员专属折扣权益，周均 GMV 120 万+，点击率由 2.1% 提升至 3.4%。",
      },
      {
        title: "智能选品看板搭建",
        desc: "围绕目标品类池梳理销量、评价、价格力、会员权益及历史转化等选品维度，搭建 AI 选品看板；编写选品 Skill，将业务规则、指标权重和筛选条件结构化，对候选商品自动评分并输出优先级排序，辅助运营快速完成选品决策。",
      },
      {
        title: "618 开卡礼监测自动化",
        desc: "搭建开卡礼数据监测表，配置定时触发、数据拉取、清洗校验、指标计算、表格回写和异常提醒等工作流节点；自动更新曝光、点击、领券、开卡及成本数据，减少重复人工维护，并支持活动期间及时定位转化波动。",
      },
    ],
    skills: ["智能选品", "A/B Test", "漏斗分析", "工作流自动化", "可视化看板", "跨部门协同"],
  },
  {
    id: "mgcc",
    company: "MGCC 众引传播",
    role: "解决方案",
    period: "2024.6 — 2024.8",
    tag: "数据洞察 · 投放",
    categories: ["product"],
    brief: "以 Python/R 与 LLM 辅助跨行业研究支撑 3 个项目立项，落地小红书搜索广告使 CPE/CPM 下降 40%。",
    highlights: ["支撑 3 个立项", "50 万预算", "CPE/CPM ↓40%", "多源数据沉淀"],
    summary:
      "横跨快消、母婴、美妆与汽车行业，融合定量清洗、LLM 文献整理与搜索投放实验，为品牌提供可复用的市场与媒介方案。",
    bullets: [
      {
        title: "行业研究与机会分析",
        desc: "使用 Python/R 清洗快消、母婴、美妆和汽车行业数据，使用 LLM 对公开资料、竞品案例和市场报告进行去重、摘要与标签整理，辅助 Desk Research 提升资料处理效率；结合地理文化因子构建市场机会评估框架，输出细分赛道与人群洞察，支撑 3 个项目立项。",
      },
      {
        title: "搜索投放策略与效果分析",
        desc: "从 0 到 1 落地小红书搜索广告，围绕曝光、点击、互动和转化数据分析关键词及创意表现，通过 A/B Test 持续优化关键词组合、内容方向和预算分配；累计管理预算 50 万，推动核心指标 CPE/CPM 下降 40%，获小红书搜索推广初级证书。",
      },
      {
        title: "多平台数据整合与方法沉淀",
        desc: "整合巨量云图、蒲公英等多源数据，统一人群、内容、媒介与效果指标口径，输出标准化广告产品分析报告，为人群定位、媒介选择和创意方向提供依据；将搜索投放、数据分析及异常排查经验沉淀为团队指南，提升方案复用和项目交付效率。",
      },
    ],
    skills: ["Python", "R", "数据分析", "A/B Test", "LLM API", "指标体系"],
  },
];

export const PROJECTS = [
  {
    id: "prompt-skill",
    title: "提示词工程自动生成与优化 Skill",
    subtitle: "独立开发 · Claude Code Skill",
    period: "2026.2 — 2026.8",
    keyMetric: "+80%",
    keyMetricLabel: "测试中单次任务成功率提升",
    summary:
      "搭建“需求采集 → 模糊度检测 → 动态追问 → 结构化输出 → 反馈优化”闭环，将模糊需求转化为可执行的 LLM / Agent 指令，沉淀版本化 Schema 与评测体系。",
    bullets: [
      {
        title: "需求澄清设计",
        desc: "搭建“需求采集-模糊度检测-动态追问-结构化输出-反馈优化”闭环，将模糊需求转为可执行的 LLM/Agent 指令；覆盖网页开发、Agent 搭建与工具型应用，并完整输出上下文、业务约束、验收标准和执行步骤。",
      },
      {
        title: "对话编排与质量控制",
        desc: "基于 Claude Code Skill 管理多轮状态和输出约束，按产品逻辑、交互结构和技术边界拆解需求；设计上下文继承、缺失信息追问和对话终止条件，减少无效追问，测试中单次任务成功率提升 80%。",
      },
      {
        title: "评测与规则复用",
        desc: "建立典型任务测试集，围绕追问有效性、需求完整性、指令可执行性和格式合规率迭代 Prompt；沉淀输出 Schema、校验规则、失败案例和场景模板，支持不同任务版本化评测与快速复用。",
      },
    ],
    tags: ["Claude Code Skill", "Prompt Engineering", "动态追问", "结构化输出", "版本化评测"],
    links: [
      {
        label: "GitHub 源码",
        url: "https://github.com/RocoSONG/prompt-architect",
        kind: "github",
      },
    ],
  },
  {
    id: "growth-compass",
    title: "“增长罗盘” AI 用户增长 Copilot",
    subtitle: "独立开发 · 全栈可交互 Demo",
    period: "2026.6 — 2026.9",
    keyMetric: "7天 → 1h",
    keyMetricLabel: "单次增长实验策划周期",
    summary:
      "将策略策划、执行上线与效果复盘产品化，内嵌“基线 + Lift”预估模型与 A/B 测试统计检验，完成 GitHub Pages + Vercel Serverless 全栈交付。",
    bullets: [
      {
        title: "AI 增长 Copilot",
        desc: "将策略策划、执行上线和效果复盘产品化，利用 LLM 基于目标、人群、预算、周期与资源约束生成增长玩法、实验假设、任务拆解和执行计划，使单次增长实验策划周期由 7 天缩短至 1 小时。",
      },
      {
        title: "归因与实验决策",
        desc: "构建“基线+策略增量 Lift”预估模型及 A/B 测试统计检验模块，自动计算实验组与对照组差异、t 值和 p 值，量化策略增量、识别显著性并输出可复用的实验复盘结论。",
      },
      {
        title: "工程化与可用性",
        desc: "搭建 Serverless 后端代理、多级降级、超时重试和格式校验机制，隔离 API 密钥并处理模型响应失败、输出异常和服务不可用等边界场景，保障策略生成主流程稳定可用。",
      },
      {
        title: "全栈产品交付",
        desc: "完成 GitHub Pages 前端与 Vercel 后端部署及前后端联调，交付在线可交互 Demo，完整展示策略生成、执行计划、实验配置、效果归因与复盘流程。",
      },
    ],
    tags: ["LLM API", "A/B Test", "t 检验", "Serverless", "Vercel", "GitHub Pages"],
    links: [
      {
        label: "在线体验 Demo",
        url: "https://rocosong.github.io/northstar/",
        kind: "demo",
      },
      {
        label: "GitHub 源码",
        url: "https://github.com/RocoSONG/northstar",
        kind: "github",
      },
    ],
  },
];

export const PROMPT_SCENARIOS = [
  {
    id: "agent",
    label: "客服 Agent 设计",
    raw: "帮我做一个咖啡小程序的客服机器人，要能回答积分兑换问题。",
    ambiguity: [
      "未定义余额不足 / 库存告罄 / 券门槛冲突时的降级策略",
      "缺少意图枚举与多轮槽位采集顺序",
      "缺少转人工触发条件与可解释输出格式",
    ],
    questions: [
      "当顿点余额不足以全额兑换时，是否优先推荐“顿点+现金”组合？",
      "优惠券门槛与活动价叠加规则冲突时，以哪个数据源为准？",
      "连续几轮未识别意图或涉及资损风险时转交人工客服？",
    ],
    structured: {
      role: "小程序兑换与咨询决策 Agent",
      constraints: ["实时校验余额、库存与券门槛", "信息不足时主动追问槽位", "异常与规则冲突强制兜底转人工"],
      output: "JSON { intent, missing_slots[], plan_options[], explain, handoff }",
      criteria: "典型问法测试集 UAT 验收通过，零规则编造",
    },
  },
  {
    id: "growth",
    label: "增长实验策划",
    raw: "我想在 618 期间做个 PLUS 会员拉新活动，提高转化率。",
    ambiguity: [
      "缺少目标人群分层、预算上限与活动周期",
      "未指定对照基线与显著性判定口径",
      "缺少跨部门协同节点与风险预案",
    ],
    questions: [
      "核心拉新目标是指向未开卡高潜用户还是沉默老客召回？",
      "单用户补贴成本上限是多少？是否允许灰度分流？",
      "核心监测漏斗止步于领券、开卡还是首单转化？",
    ],
    structured: {
      role: "618 拉新增长实验规划助手",
      constraints: ["基线 + 策略增量 Lift 预估", "A/B 分流样本量校验", "自动输出执行排期与风险检查表"],
      output: "Markdown { 实验假设, 流量分组, 指标口径, t/p 检验方案, 复盘模板 }",
      criteria: "策略可执行、指标闭环、支持灰度回滚",
    },
  },
  {
    id: "dashboard",
    label: "选品看板搭建",
    raw: "帮我整理一份商品评分规则，做成运营能直接用的选品看板。",
    ambiguity: [
      "未明确候选商品池范围与核心指标权重",
      "缺少异常值清洗规则与更新频率",
      "未约定优先级分层与人工复核机制",
    ],
    questions: [
      "销量、评价、价格力与历史转化之间如何分配权重？",
      "数据更新采用定时自动拉取还是手动触发导入？",
      "输出只需 Top N 排序，还是需要附带入选/淘汰原因？",
    ],
    structured: {
      role: "智能选品评分与看板 Schema 生成器",
      constraints: ["权重结构化配置", "缺失值与异常波动预警", "输出可追溯的得分拆解"],
      output: "Schema { sku_id, weighted_score, tier, rationale, alert_flag }",
      criteria: "口径统一、权重可热更新、支持自动化回写",
    },
  },
];

export const EDUCATION = [
  {
    school: "香港大学",
    degree: "理学硕士",
    major: "地理空间数据科学",
    period: "2026.9 — 2027.11",
    courses: ["机器学习", "深度学习", "空间统计学", "空间数据科学与云计算", "数据处理与时空分析"],
  },
  {
    school: "宁波诺丁汉大学",
    degree: "理学学士",
    major: "数学与应用数学",
    period: "2022.9 — 2026.7",
    courses: ["统计模型方法论", "科学计算与数值分析", "随机模型", "复变函数", "数学分析", "优化理论"],
  },
];

export const AWARDS = [
  {
    rank: "全国一等奖",
    title: "2024 全国商业精英挑战赛",
    period: "2023.12 — 2024.11",
    tier: "national",
  },
  {
    rank: "湖南省一等奖",
    title: "2024 “互联网+”创新创业大赛",
    period: "2023.5 — 2024.10",
    tier: "provincial",
  },
  {
    rank: "华东区域优胜奖",
    title: "2024 IMA 管理会计案例大赛",
    period: "2024.2 — 2024.9",
    tier: "regional",
  },
];

export const SKILL_GROUPS = [
  {
    id: "ai",
    name: "AI 产品",
    desc: "从 Prompt 与状态编排到评测集与异常兜底",
    items: [
      "LLM API",
      "Prompt Engineering",
      "Agent Workflow",
      "意图识别",
      "动态追问",
      "结构化输出",
      "知识库构建",
      "测试集与评测",
      "异常兜底",
    ],
  },
  {
    id: "product",
    name: "产品运营",
    desc: "以业务规则、漏斗思维与跨部门协同推动闭环",
    items: [
      "需求拆解",
      "用户调研",
      "用户分层",
      "智能选品",
      "增长实验",
      "漏斗分析",
      "指标体系",
      "PRD",
      "UAT",
      "SOP",
      "跨部门协同",
      "数据复盘",
    ],
  },
  {
    id: "data",
    name: "数据分析",
    desc: "扎根数学统计基础，输出清晰可验证的决策依据",
    items: [
      "SQL",
      "Python",
      "R",
      "pandas",
      "Tableau",
      "A/B Test",
      "t 检验",
      "数据清洗",
      "可视化看板",
      "自动化监测与复盘",
    ],
  },
  {
    id: "eng",
    name: "工程交付",
    desc: "具备前后端联调、云函数代理与稳定降级能力",
    items: [
      "Claude Code Skill",
      "Serverless",
      "REST API",
      "Git",
      "JSON",
      "GitHub Pages",
      "Vercel",
      "工作流自动化",
      "降级与重试机制",
    ],
  },
];

export const JOURNEY_NODES = [
  { year: "2022.9", title: "宁波诺丁汉大学", sub: "数学与应用数学（已毕业）", note: "统计模型、随机过程、优化理论与科学计算" },
  { year: "2024.6", title: "MGCC 众引传播", sub: "解决方案实习", note: "Python/R + LLM 辅助行业研究，50 万搜索预算 CPE/CPM ↓40%" },
  { year: "2025.5", title: "京东零售", sub: "平台产品运营实习", note: "618 拉新转化 5%、每周爆款 GMV 120万+、AI 选品 Skill" },
  { year: "2026.2", title: "独立开发双项目", sub: "Prompt Architect · 增长罗盘", note: "任务成功率 +80%，策划周期 7天→1h，全栈上线 Demo" },
  { year: "2026.5", title: "三顿半咖啡", sub: "AI产品经理实习", note: "客服 Agent 规则矩阵与评测集、UAT 验收及动销看板" },
  { year: "2026.9", title: "香港大学 · 布宜诺", sub: "硕士在读 · FDE 实习", note: "空间数据科学 + 端到端交付组织发展智能工作台 v1.416" },
];

export const FDE_FLOW_DETAILS = {
  "01": {
    label: "Moka / OA → 状态机 → 归档",
    detail: "覆盖入职资料收集审核、部门确认、签约与放弃入职保密说明；离职支持普通与协商路径（补偿测算/交接结算/行政账号关闭），支持流程退回重办并与档案解耦。",
  },
  "02": {
    label: "本地 OCR → 规则校验 → 人工兜底",
    detail: "身份证、学生证、学历学位与工资截图均在本地 OCR 解析，原件绝不外发至外部大模型；DeepSeek 仅辅助钉钉文字语义理解，识别不清时保留人工核对入口。",
  },
  "03": {
    label: "钉钉 Stream 机器人 ↔ 工作台回写",
    detail: "打通 Moka 实时同步、企业邮箱与钉钉 OA / 通讯录 / 考勤 / 年假；自动推送核对与行政关闭通知，并将符合规则的机器人回复回写业务状态。",
  },
  "04": {
    label: "模板引擎 → PDF / 档案库 → Excel",
    detail: "按签约主体填充 python-docx 生成合同与证明并输出 PDF；资料库按一二级部门归档支持检索与历史导入，同步输出人员总表与月度薪资确认 Excel。",
  },
};

export const SKILL_EVIDENCE = {
  "LLM API": [{ label: "布宜诺 FDE 工作台", type: "exp", id: "bueno" }, { label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }, { label: "MGCC 众引传播", type: "exp", id: "mgcc" }],
  "Prompt Engineering": [{ label: "Prompt Architect", type: "proj", id: "prompt-skill" }, { label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }],
  "Agent Workflow": [{ label: "布宜诺 FDE 工作台", type: "exp", id: "bueno" }, { label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }],
  "意图识别": [{ label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }],
  "动态追问": [{ label: "Prompt Architect", type: "proj", id: "prompt-skill" }, { label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }],
  "结构化输出": [{ label: "Prompt Architect", type: "proj", id: "prompt-skill" }, { label: "京东 AI 选品 Skill", type: "exp", id: "jd" }],
  "知识库构建": [{ label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }],
  "测试集与评测": [{ label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }, { label: "Prompt Architect", type: "proj", id: "prompt-skill" }],
  "异常兜底": [{ label: "三顿半客服 Agent", type: "exp", id: "saturnbird" }, { label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }],
  "PRD": [{ label: "三顿半 AI产品经理", type: "exp", id: "saturnbird" }, { label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }],
  "UAT": [{ label: "三顿半 AI产品经理", type: "exp", id: "saturnbird" }],
  "SOP": [{ label: "三顿半 AI产品经理", type: "exp", id: "saturnbird" }],
  "智能选品": [{ label: "京东零售", type: "exp", id: "jd" }],
  "漏斗分析": [{ label: "京东零售", type: "exp", id: "jd" }, { label: "三顿半咖啡", type: "exp", id: "saturnbird" }],
  "A/B Test": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }, { label: "京东零售", type: "exp", id: "jd" }, { label: "MGCC 众引传播", type: "exp", id: "mgcc" }],
  "t 检验": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }],
  "Python": [{ label: "布宜诺 FDE 工作台", type: "exp", id: "bueno" }, { label: "MGCC 众引传播", type: "exp", id: "mgcc" }],
  "R": [{ label: "MGCC 众引传播", type: "exp", id: "mgcc" }],
  "可视化看板": [{ label: "三顿半动销看板", type: "exp", id: "saturnbird" }, { label: "京东 AI 选品看板", type: "exp", id: "jd" }],
  "自动化监测与复盘": [{ label: "京东 618 开卡礼监测", type: "exp", id: "jd" }],
  "Claude Code Skill": [{ label: "Prompt Architect", type: "proj", id: "prompt-skill" }, { label: "京东 AI 选品 Skill", type: "exp", id: "jd" }],
  "Serverless": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }],
  "GitHub Pages": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }, { label: "本个人主页", type: "url", url: "https://rocosong.github.io/" }],
  "Vercel": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }],
  "工作流自动化": [{ label: "布宜诺 FDE 工作台", type: "exp", id: "bueno" }, { label: "京东 618 监测流", type: "exp", id: "jd" }],
  "降级与重试机制": [{ label: "增长罗盘 Copilot", type: "proj", id: "growth-compass" }, { label: "布宜诺 FDE 工作台", type: "exp", id: "bueno" }],
};

export const ASSISTANT_QA = [
  {
    id: "fde",
    prompt: "布宜诺 FDE 实习做了什么？",
    answer:
      "目前在深圳布宜诺创新科技担任 AI应用工程师（FDE方向）实习生，端到端搭建并交付组织发展（HR）智能工作台（v1.416，315 个已核验业务文件，220 项专项测试通过）。技术栈采用 React 19 + TypeScript + Node.js + FastAPI + SQLite，打通 Moka、钉钉 OA/机器人与企业邮箱，核心亮点是隐私优先的混合 AI 架构——身份证/工资图走本地 OCR 不外发原件，DeepSeek 仅辅助钉钉文本语义理解，并自动化输出合同 Word/PDF 与 Excel 报表。",
    actions: [
      { label: "展开 FDE 详拆 →", type: "exp", id: "bueno" },
      { label: "GitHub 私有仓库 ↗", type: "url", url: "https://github.com/RocoSONG/FDE-SaaS-project" },
    ],
  },
  {
    id: "saturnbird",
    prompt: "三顿半怎么做 AI产品经理？",
    answer:
      "在三顿半咖啡担任 AI产品经理，主导小程序客服 Agent 的规则建模与 PRD 拆解：设计意图分类、槽位采集与“顿点+现金”可解释推荐决策矩阵；规划多轮对话状态流、知识库与异常兜底/转人工策略；牵头搭建典型问法评测集与 UAT 验收机制。同时落地“新品尝鲜”增长（数万级 GMV 增量）和库存动销看板（2000+ 件清仓）。",
    actions: [
      { label: "查看三顿半详情 →", type: "exp", id: "saturnbird" },
    ],
  },
  {
    id: "projects",
    prompt: "最推荐看哪个个人项目？",
    answer:
      "推荐两个互补的独立开发项目：\n1.「增长罗盘 · Northstar」：AI 用户增长 Copilot，把增长策划周期从 7 天缩至 1 小时，内嵌 Lift 预估与 A/B t 检验，已部署全栈在线 Demo。\n2.「Prompt Architect」：Claude Code Skill，把模糊想法通过动态追问转为可执行指令，测试单次成功率提升 80%。",
    actions: [
      { label: "体验增长罗盘 Demo ↗", type: "url", url: "https://rocosong.github.io/northstar/" },
      { label: "Prompt Architect 源码 ↗", type: "url", url: "https://github.com/RocoSONG/prompt-architect" },
    ],
  },
  {
    id: "bg",
    prompt: "教育背景和核心优势？",
    answer:
      "本科毕业于宁波诺丁汉大学数学与应用数学，目前攻读香港大学地理空间数据科学硕士。核心优势在于“数学统计底座 × AI 产品规则设计 × FDE 全栈工程交付”三者打通：既能写 PRD、拆漏斗和设计评测集，也能亲手落地 React/FastAPI/Serverless/OCR/Agent 工作流。",
    actions: [
      { label: "跳转到能力图谱 →", type: "scroll", target: "skills" },
      { label: "打开 ⌘K 速查", type: "palette" },
    ],
  },
  {
    id: "contact",
    prompt: "怎么联系宋子昂？",
    answer:
      "欢迎交流 AI 应用工程（FDE）、AI Agent 产品设计或数据增长相关机会。邮箱：sza20040918@outlook.com，电话：15173318729，GitHub：@RocoSONG。",
    actions: [
      { label: "复制邮箱", type: "copy", value: "sza20040918@outlook.com", msg: "邮箱已复制" },
      { label: "复制手机号", type: "copy", value: "15173318729", msg: "手机号已复制" },
      { label: "访问 GitHub ↗", type: "url", url: "https://github.com/RocoSONG" },
    ],
  },
];
