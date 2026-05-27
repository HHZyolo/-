import { Mail, Phone, FileText, PenLine } from "lucide-react";
import FadeIn from "../components/FadeIn";
import ContactButton from "../components/ContactButton";
import { profile } from "../data/profile";

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="bg-ink rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-30 px-5 sm:px-8 md:px-12 pt-20 sm:pt-24 md:pt-28 pb-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn y={30}>
          <div className="text-center mb-12 md:mb-16">
            <div className="mono text-mist/40 text-xs tracking-widest uppercase mb-4">
              ── Let&apos;s talk
            </div>
            <h2
              className="hero-heading font-black uppercase leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 11vw, 180px)" }}
            >
              Get in touch
            </h2>
            <p className="text-mist/60 mt-6 max-w-xl mx-auto">
              欢迎聊聊 AI 产品、Agent 设计、RAG 工程，或任何你正在构建的东西。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ContactButton href={`mailto:${profile.email}`} />
            </div>
          </div>
        </FadeIn>

        <FadeIn y={20} delay={0.1}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
            <ContactItem
              icon={<Mail size={16} strokeWidth={2} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactItem
              icon={<Phone size={16} strokeWidth={2} />}
              label="Phone"
              value={profile.phone}
              href={`tel:${profile.phone.replace(/-/g, "")}`}
            />
            <ContactItem
              icon={<FileText size={16} strokeWidth={2} />}
              label="Resume"
              value="下载简历 PDF"
              href={profile.resume}
              target="_blank"
            />
            <ContactItem
              icon={<PenLine size={16} strokeWidth={2} />}
              label="Writing"
              value="兜得 Grace"
              href="#writing"
            />
          </div>
        </FadeIn>

        <div className="pt-8 border-t border-mist/10 flex items-center justify-between flex-wrap gap-3">
          <div className="mono text-mist/40 text-xs tracking-widest">
            © {new Date().getFullYear()} {profile.nameCN} · {profile.nameEN}
          </div>
          <div className="mono text-mist/30 text-xs tracking-widest uppercase">
            Crafted with care · 中文 / EN
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
  target,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  target?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      className="group flex items-center gap-4 rounded-2xl border border-mist/15 p-4 hover:border-mist/40 hover:bg-white/[0.02] transition-all"
    >
      <span className="w-10 h-10 shrink-0 rounded-xl border border-mist/15 flex items-center justify-center text-mist/70 group-hover:text-mist transition-colors">
        {icon}
      </span>
      <span className="flex flex-col min-w-0">
        <span className="mono text-[10px] uppercase tracking-widest text-mist/40">
          {label}
        </span>
        <span className="text-mist text-sm truncate">{value}</span>
      </span>
    </a>
  );
}
