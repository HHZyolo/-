import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, type Project } from "../data/projects";
import GhostButton from "../components/GhostButton";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-ink rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 md:pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12 md:mb-16 px-2">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 11vw, 160px)" }}
          >
            Projects
          </h2>
          <span className="mono text-mist/40 text-sm tracking-widest uppercase">
            ── 项目经历
          </span>
        </div>

        <div>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.index}
              project={p}
              index={i}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    container: undefined,
    offset: ["start end", "end start"],
  });
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const topOffset = 80 + index * 28;

  return (
    <div
      ref={cardRef}
      style={{ height: "92vh" }}
      className="sticky-card flex items-start justify-center"
    >
      <motion.div
        style={{
          scale,
          top: `${topOffset}px`,
        }}
        className="sticky w-full"
      >
        <article
          className="rounded-[32px] sm:rounded-[40px] md:rounded-[48px] border border-mist/25 bg-[#0c0c0c] p-5 sm:p-7 md:p-10 overflow-hidden"
          style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.4)" }}
        >
          {/* TOP ROW */}
          <div className="flex items-start justify-between gap-4 flex-wrap mb-6 md:mb-8">
            <div className="flex items-start gap-5 md:gap-7 flex-1 min-w-0">
              <span
                className="hero-heading font-black leading-none shrink-0"
                style={{ fontSize: "clamp(3rem, 7vw, 100px)" }}
              >
                {project.index}
              </span>
              <div className="flex-1 min-w-0">
                <div className="mono text-mist/45 text-[11px] md:text-xs tracking-widest uppercase mb-2">
                  {project.category}
                  <span className="opacity-60"> · {project.period}</span>
                </div>
                <h3 className="text-mist text-xl sm:text-2xl md:text-3xl font-medium leading-tight">
                  {project.name}
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="mono text-[10px] md:text-xs px-2.5 py-1 rounded-md border border-mist/15 text-mist/60 bg-white/[0.02]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {project.archUrl && (
              <GhostButton href={project.archUrl} target="_blank" rel="noopener" size="sm">
                架构图 <ExternalLink size={12} strokeWidth={2.5} />
              </GhostButton>
            )}
          </div>

          {/* BACKGROUND */}
          <p className="text-mist/70 text-sm md:text-[15px] leading-relaxed mb-7 max-w-3xl">
            {project.background}
          </p>

          {/* GRID: responsibilities + metrics */}
          <div className="grid md:grid-cols-5 gap-5 md:gap-8">
            <div className="md:col-span-3">
              <div className="mono text-mist/40 text-[10px] tracking-widest uppercase mb-3">
                ── 核心职责
              </div>
              <ul className="flex flex-col gap-2.5">
                {project.responsibilities.map((r, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-mist/75 text-sm leading-relaxed"
                  >
                    <span className="mono text-mist/30 mt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="mono text-mist/40 text-[10px] tracking-widest uppercase mb-3">
                ── 项目成果
              </div>
              <div className="grid grid-cols-2 gap-2">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-mist/15 bg-white/[0.02] p-3 md:p-4"
                  >
                    <div
                      className="hero-heading font-bold leading-tight mb-1"
                      style={{ fontSize: "clamp(1.05rem, 1.8vw, 1.6rem)" }}
                    >
                      {m.value}
                    </div>
                    <div className="mono text-mist/45 text-[10px] tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
              {project.archUrl && (
                <a
                  href={project.archUrl}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-mist/60 hover:text-mist text-xs mono tracking-wider transition-colors"
                >
                  查看系统架构图 <ArrowUpRight size={12} strokeWidth={2.5} />
                </a>
              )}
            </div>
          </div>
        </article>
      </motion.div>
    </div>
  );
}
