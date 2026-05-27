import FadeIn from "../components/FadeIn";
import { experiences } from "../data/experience";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="w-full px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-28"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn y={30}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12 md:mb-16">
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 9vw, 120px)" }}
            >
              Experience
            </h2>
            <span className="mono text-mist/40 text-sm tracking-widest uppercase">
              ── 工作经历
            </span>
          </div>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-0 sm:left-[140px] md:left-[180px] top-0 bottom-0 w-px bg-mist/15" />

          <ul className="flex flex-col gap-8 md:gap-12">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.company + exp.period} y={30} delay={i * 0.08}>
                <li className="relative pl-8 sm:pl-[170px] md:pl-[210px]">
                  <span
                    className="absolute left-[-5px] sm:left-[135px] md:left-[175px] top-2 w-2.5 h-2.5 rounded-full bg-mist"
                    style={{ boxShadow: "0 0 0 4px rgba(215,226,234,0.12)" }}
                  />
                  <div className="absolute left-0 top-0 hidden sm:block w-[120px] md:w-[150px] text-right pr-4">
                    <span className="mono text-mist/60 text-xs md:text-sm tracking-wider">
                      {exp.period}
                    </span>
                  </div>

                  <div className="border border-mist/15 rounded-2xl p-5 md:p-7 bg-white/[0.015] hover:border-mist/30 transition-colors">
                    <div className="flex items-baseline justify-between flex-wrap gap-2 mb-1">
                      <h3 className="text-mist text-lg md:text-xl font-medium">
                        {exp.role}
                      </h3>
                      <span className="mono text-mist/40 text-xs sm:hidden tracking-wider">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-mist/60 text-sm md:text-base mb-3">
                      {exp.company}
                    </div>
                    <p className="text-mist/70 text-sm md:text-base leading-relaxed mb-4">
                      {exp.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className="mono text-[11px] md:text-xs px-2.5 py-1 rounded-md border border-mist/15 text-mist/70 bg-white/[0.02]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
