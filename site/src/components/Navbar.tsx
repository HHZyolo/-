import FadeIn from "./FadeIn";

const links = [
  { label: "关于", href: "#about" },
  { label: "经历", href: "#experience" },
  { label: "项目", href: "#projects" },
  { label: "文章", href: "#writing" },
  { label: "联系", href: "#contact" },
];

export default function Navbar() {
  return (
    <FadeIn y={-20} delay={0}>
      <nav className="relative flex items-center px-6 md:px-10 pt-6 md:pt-8">
        <div className="hidden md:block text-mist font-medium tracking-widest uppercase text-sm md:text-base shrink-0">
          <span className="mono">HHZ</span>
          <span className="opacity-40 mx-2">/</span>
          <span className="opacity-60">兜得 Grace</span>
        </div>
        <div className="flex items-center gap-6 sm:gap-10 md:gap-12 lg:gap-14 mx-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-mist font-medium uppercase tracking-wider text-sm md:text-base lg:text-[1.05rem] hover:opacity-70 transition-opacity duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="hidden md:block w-[170px] shrink-0" aria-hidden />
      </nav>
    </FadeIn>
  );
}
