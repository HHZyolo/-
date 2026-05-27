import { useEffect, useRef, useState } from "react";
import { capabilityRow, achievementRow } from "../data/keywords";

function Row({ items, dir }: { items: string[]; dir: 1 | -1 }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div className="flex gap-3 will-change-transform" style={{ width: "max-content" }}>
      {tripled.map((label, i) => (
        <div
          key={`${dir}-${i}-${label}`}
          className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-mist/15 bg-white/[0.02] backdrop-blur-sm"
          style={{ minWidth: 220 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-mist/40" />
          <span className="mono text-mist/85 text-sm md:text-base whitespace-nowrap tracking-wide">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowTopRef = useRef<HTMLDivElement>(null);
  const rowBotRef = useRef<HTMLDivElement>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offset = (window.scrollY - (rect.top + window.scrollY) + window.innerHeight) * 0.3;
      const value = offset - 200;
      if (rowTopRef.current) {
        rowTopRef.current.style.transform = `translateX(${value}px)`;
      }
      if (rowBotRef.current) {
        rowBotRef.current.style.transform = `translateX(${-value}px)`;
      }
      setTick((t) => t + 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-ink pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div ref={rowTopRef}>
          <Row items={capabilityRow} dir={1} />
        </div>
        <div ref={rowBotRef}>
          <Row items={achievementRow} dir={-1} />
        </div>
      </div>
    </section>
  );
}
