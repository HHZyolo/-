export interface Platform {
  name: string;
  handle: string;
  description: string;
  url?: string;
  accent: string;
}

export const platforms: Platform[] = [
  {
    name: "公众号",
    handle: "兜得 Grace",
    description: "AI 产品方法论 · 长文沉淀",
    url: "https://mp.weixin.qq.com/s/osWecXo6vcLw24cBbxkkZQ",
    accent: "#7621B0",
  },
  {
    name: "小红书",
    handle: "兜得 Grace",
    description: "AI 实践记录 · 行业观察",
    url: "https://www.xiaohongshu.com/user/profile/63ff7d03000000001400cf4f",
    accent: "#B600A8",
  },
  {
    name: "人人都是产品经理",
    handle: "兜得 Grace",
    description: "Agent 设计 · RAG 实践 · 评测体系",
    url: "https://www.woshipm.com/u/1677889",
    accent: "#BE4C00",
  },
];

export interface Article {
  title: string;
  platform: string;
  date: string;
  url?: string;
}

export const articles: Article[] = [];
