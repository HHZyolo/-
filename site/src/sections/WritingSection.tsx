import FadeIn from "../components/FadeIn";
import { platforms } from "../data/writing";
import { ArrowUpRight } from "lucide-react";

export default function WritingSection() {
  return (
    <section
      id="writing"
      className="bg-[#f4f3ec] text-[#1a1816] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-20 px-5 sm:px-8 md:px-12 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24 md:pb-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn y={30}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-3">
            <h2
              className="font-black uppercase leading-none tracking-tight text-[#1a1816]"
              style={{ fontSize: "clamp(2.5rem, 11vw, 160px)" }}
            >
              Writing
            </h2>
            <span className="mono text-[#5c574f]/60 text-sm tracking-widest uppercase">
              ── 行业输出
            </span>
          </div>
          <p className="text-[#5c574f] text-base md:text-lg max-w-2xl leading-relaxed mb-12 md:mb-16">
            以「兜得 Grace」为笔名持续输出 AI 产品方向内容 — Agent 设计、RAG 实践、AI 产品方法论。
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {platforms.map((p, i) => {
            const hasUrl = Boolean(p.url);
            const cardClass = `group block h-full rounded-3xl border border-[#1a1816]/10 bg-white p-6 md:p-7 transition-all ${
              hasUrl
                ? "hover:border-[#1a1816]/30 hover:-translate-y-1 cursor-pointer"
                : "cursor-default"
            }`;
            const inner = (
              <>
                <div className="flex items-start justify-between mb-8">
                  <div
                    className="mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded"
                    style={{
                      background: `${p.accent}15`,
                      color: p.accent,
                    }}
                  >
                    Platform / 0{i + 1}
                  </div>
                  {hasUrl ? (
                    <ArrowUpRight
                      size={20}
                      strokeWidth={2}
                      className="text-[#a09a90] group-hover:text-[#1a1816] transition-colors"
                    />
                  ) : (
                    <span className="mono text-[10px] text-[#a09a90] tracking-widest uppercase">
                      暂未公开
                    </span>
                  )}
                </div>
                <h3 className="text-2xl md:text-[28px] font-medium text-[#1a1816] mb-2">
                  {p.name}
                </h3>
                <div className="mono text-sm text-[#5c574f] mb-4">@ {p.handle}</div>
                <p className="text-[#5c574f] text-sm leading-relaxed">
                  {p.description}
                </p>
              </>
            );
            return (
              <FadeIn key={p.name} y={30} delay={i * 0.08}>
                {hasUrl ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                    style={{ borderTop: `3px solid ${p.accent}` }}
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    className={cardClass}
                    style={{ borderTop: `3px solid ${p.accent}` }}
                  >
                    {inner}
                  </div>
                )}
              </FadeIn>
            );
          })}
        </div>

        <FadeIn y={20} delay={0.3}>
          <div className="mt-10 text-center mono text-[#a09a90] text-xs tracking-wider uppercase">
            文章列表持续更新中
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
