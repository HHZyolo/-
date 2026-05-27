export interface Experience {
  company: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
}

export const experiences: Experience[] = [
  {
    company: "芜湖市鸿翎供应链有限公司",
    role: "AI 产品经理",
    period: "2025.10 — 2026.03",
    summary:
      "负责公司 AI 方向产品规划与落地。从需求拆解、Agent 编排、Prompt 工程到模型选型、评测体系搭建，完成路况分析系统从方案设计到 PoC 验证的全流程闭环。",
    tags: ["Multi-Agent", "RAG", "LangGraph", "Token ≤¥0.5", "改线采纳 72%"],
  },
  {
    company: "苏州善行驿站文化发展有限公司",
    role: "产品经理",
    period: "2024.02 — 2025.01",
    summary:
      "面向街道办及下属社区的一体化服务平台。从后端开发起步，逐步转向产品规划与客户对接，将模糊治理诉求拆解为结构化产品需求，推动 AI 工具在团队内的落地应用。",
    tags: ["数字化平台", "客户对接", "AI 工具落地", "13 社区"],
  },
  {
    company: "哔哩哔哩股份有限公司",
    role: "后端开发实习生",
    period: "2023.09 — 2023.12",
    summary:
      "Web 投稿端智能封面功能数据后台开发。负责接口开发支持多维度数据拉取与可视化，并配合产品完成用户问卷的数据清洗与结构化整理。",
    tags: ["数据后台", "用户调研", "灰度迭代"],
  },
];
