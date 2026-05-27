import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });
  const chars = Array.from(text);

  return (
    <p ref={ref} className={className} style={{ position: "relative" }}>
      {chars.map((ch, i) => {
        const start = i / chars.length;
        const end = (i + 1) / chars.length;
        return <Char key={i} ch={ch} start={start} end={end} progress={scrollYProgress} />;
      })}
    </p>
  );
}

function Char({
  ch,
  start,
  end,
  progress,
}: {
  ch: string;
  start: number;
  end: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span style={{ opacity: 0 }}>{ch}</span>
      <motion.span
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          opacity,
        }}
      >
        {ch}
      </motion.span>
    </span>
  );
}
