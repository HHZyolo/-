import FadeIn from "../components/FadeIn";
import ContactButton from "../components/ContactButton";
import GhostButton from "../components/GhostButton";
import AnimatedText from "../components/AnimatedText";
import { profile } from "../data/profile";
import { Download } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 relative"
    >
      <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 max-w-3xl text-center">
        <FadeIn y={40} delay={0}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text="一个走完 AI 产品端到端闭环的产品经理。从需求拆解、多 Agent 编排、Prompt 设计，到 RAG 知识库、模型选型、评测体系，落过项目也卖过产品。后端开发的底子让我能和研发讲清架构、和业务讲清价值，剩下的事情就是把它们一件一件做出来。"
          className="text-mist font-medium leading-relaxed"
        />

        <FadeIn y={20} delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ContactButton href={`mailto:${profile.email}`} />
            <GhostButton href={profile.resume} target="_blank" rel="noopener">
              <Download size={14} strokeWidth={2.5} />
              下载简历
            </GhostButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
