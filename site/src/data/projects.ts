export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  index: string;
  name: string;
  category: string;
  period: string;
  tags: string[];
  background: string;
  responsibilities: string[];
  metrics: Metric[];
  archUrl?: string;
}

export const projects: Project[] = [
  {
    index: "01",
    name: "路况分析系统平台",
    category: "Multi-Agent + RAG · 主项目",
    period: "2025.10 — 2026.03",
    tags: ["Multi-Agent", "RAG", "LangGraph", "Plan-and-Execute"],
    background:
      "物流干线日均在途车辆 2000+，路况异常日均 200+ 起。传统模式依赖调度员人工监控加电话沟通，单次异常发现到改线决策平均耗时 45 分钟，ETA 偏差率超 15%。负责该系统多智能体架构与 RAG 知识库的整体搭建，定位为干线物流智能决策中枢。",
    responsibilities: [
      "基于 Harness Engineering 理念完成 6 Agent 编排，采用 Plan-and-Execute 模式将规划与执行分离，通过 LangGraph 实现事件驱动状态流转",
      "主 Agent 用强模型、子 Agent 用轻量模型的分层选型策略，单次端到端决策 Token 成本 ≤ ¥0.5",
      "基于 DashVector 构建多维检索的 RAG 知识库，命中历史最优解比例 68%，用工程约束治理 LLM 幻觉",
      "搭建 L1 模型层 / L2 Agent 层 / L3 业务层三层评测体系，建立 Bad Case 三级分类机制驱动持续优化闭环",
    ],
    metrics: [
      { label: "改线方案采纳率", value: "72%" },
      { label: "ETA 偏差率", value: "15% → 6%" },
      { label: "异常响应时间", value: "45min → 8min" },
      { label: "年化节省 FTE", value: "≈ 3 人" },
    ],
    archUrl: "/xiaodi-arch.html",
  },
  {
    index: "02",
    name: "AI 语音陪玩",
    category: "独立开发 · 0-1 产品",
    period: "独立开发者",
    tags: ["Vibe Coding", "豆包端到端语音", "RAG", "商业化验证"],
    background:
      "游戏陪玩市场中真人陪玩存在高单价、档期不稳、隐私顾虑三大痛点。基于自营陪玩工作室 100 名真实付费客户积累，识别 AI 语音陪伴的替代可行性，作为独立开发者通过 Vibe Coding 完成从市场洞察到冷启动的全流程。",
    responsibilities: [
      "用户需求拆解为找搭子、情绪性、亲密性三层结构，针对 996 打工人 / 大学生 / 真人陪玩存量客户分层运营",
      "初期 ASR+LLM+TTS 三段式延迟过高，切换为火山引擎豆包端到端实时语音大模型，大幅压缩全链路延迟",
      "搭建游戏术语 RAG 知识库 + 多角色 Prompt 框架，实现 VAD 实时打断与对话摘要短期记忆",
      "设计 10 分钟免费试用 + 时长包付费漏斗，以试用额度上限对冲 TTS 边际成本风险",
    ],
    metrics: [
      { label: "上线初期付费", value: "50+ 用户" },
      { label: "DAU 峰值", value: "289" },
      { label: "推广投入", value: "¥0" },
      { label: "验证结论", value: "商业可行" },
    ],
    archUrl: "/voice-arch.html",
  },
  {
    index: "03",
    name: "四口广覆盖 · 社区一体化服务平台",
    category: "数字化平台",
    period: "2024.02 — 2025.01",
    tags: ["四级行政架构", "多租户", "原子模块", "品牌专区"],
    background:
      "以产品经理 + 后端开发双角色贯穿全链路。面向街道办及下属社区设计一体化服务平台，解决基层治理中颗粒度模糊、居民触达难、台账重复上报的长期痛点。通过多轮调研将模糊治理诉求拆解为 8 大核心业务场景。",
    responsibilities: [
      "主导四级行政架构与多租户配置体系设计，将通用能力抽象为可复用原子模块",
      '采用"原子模块 + 配置驱动 + 品牌主题"三层架构，支撑十余套品牌专区独立运营',
      "面向街道办、社区居委会、物业方多类客户的长期对接，积累将模糊诉求转化为产品方案的工作方法",
      "在团队内推动 AI 工具落地，非技术背景同事借助 AI 产出效率提升 54%",
    ],
    metrics: [
      { label: "落地社区", value: "13 个" },
      { label: "覆盖小区", value: "26 个" },
      { label: "AI 提效", value: "+54%" },
      { label: "交付状态", value: "正式验收" },
    ],
  },
];
