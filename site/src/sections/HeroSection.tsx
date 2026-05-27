import Navbar from "../components/Navbar";
import ContactButton from "../components/ContactButton";
import FadeIn from "../components/FadeIn";
import Magnet from "../components/Magnet";
import { profile } from "../data/profile";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex flex-col" style={{ overflowX: "clip" }}>
      <Navbar />

      <div className="overflow-hidden mt-6 sm:mt-4 md:-mt-2 px-6 md:px-10">
        <FadeIn y={40} delay={0.15}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-[0.95] w-full text-center"
            style={{ fontSize: "clamp(2.6rem, 13.5vw, 14vw)" }}
          >
            Hi, I&apos;m Hangzhe
          </h1>
        </FadeIn>
      </div>

      <div className="mt-auto flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn y={20} delay={0.35}>
          <p
            className="text-mist font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[320px]"
            style={{ fontSize: "clamp(0.75rem, 1.25vw, 1.25rem)" }}
          >
            AI Product Manager · 2 yrs · Backend × Product · 0→1 builder · Writing as 兜得 Grace
          </p>
        </FadeIn>
        <FadeIn y={20} delay={0.5}>
          <ContactButton href={`mailto:${profile.email}`} />
        </FadeIn>
      </div>

      <FadeIn
        y={30}
        delay={0.6}
        className="absolute left-1/2 -translate-x-1/2 z-10 bottom-[18%] sm:bottom-[14%] md:bottom-[14%]"
      >
        <Magnet padding={150} strength={3}>
          <div className="relative w-[180px] sm:w-[230px] md:w-[290px] lg:w-[340px] aspect-square">
            {/* soft radial glow halo behind the head */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 50% at 50% 35%, rgba(118,33,176,0.35) 0%, rgba(190,76,0,0.12) 45%, transparent 75%)",
                filter: "blur(20px)",
              }}
            />
            <img
              src={profile.avatar}
              alt={profile.nameCN}
              className="relative w-full h-full object-contain object-top pointer-events-none select-none"
              draggable={false}
              onError={(e) => {
                const t = e.currentTarget;
                t.style.display = "none";
                const sib = t.nextElementSibling as HTMLElement | null;
                if (sib) sib.style.display = "flex";
              }}
            />
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#3a2a4a] border border-mist/20 hidden items-center justify-center mono text-mist/50 text-xs text-center p-6"
              style={{ display: "none" }}
            >
              avatar.png<br />放到 public/ 下
            </div>
          </div>
        </Magnet>
      </FadeIn>
    </section>
  );
}
