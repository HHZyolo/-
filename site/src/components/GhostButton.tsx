import type { ReactNode } from "react";

interface GhostButtonProps {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  size?: "sm" | "md";
}

export default function GhostButton({
  children,
  href,
  target,
  rel,
  onClick,
  size = "md",
}: GhostButtonProps) {
  const sizing =
    size === "sm"
      ? "px-5 py-2 text-xs sm:text-sm"
      : "px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base";
  const cls = `inline-flex items-center gap-2 rounded-full border-2 border-mist text-mist font-medium uppercase tracking-widest hover:bg-mist/10 transition ${sizing}`;
  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} onClick={onClick} type="button">
      {children}
    </button>
  );
}
