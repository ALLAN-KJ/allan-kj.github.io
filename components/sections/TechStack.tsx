"use client";

import { memo, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type SplitType from "split-type";
import { createHeadingReveal } from "@/lib/scroll-reveal";

const TECH_ROW_1 = ["Python", "C", "Java", "TypeScript", "JavaScript", "HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"];
const TECH_ROW_2 = ["Docker", "Groq API", "Three.js", "GSAP", "Lenis", "Git", "VS Code", "Node.js", "Linux", "Antigravity"];
const TECH_ROW_1_LOOP = [...TECH_ROW_1, ...TECH_ROW_1, ...TECH_ROW_1, ...TECH_ROW_1];
const TECH_ROW_2_LOOP = [...TECH_ROW_2, ...TECH_ROW_2, ...TECH_ROW_2, ...TECH_ROW_2];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotionSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getReducedMotionServerSnapshot = () => false;

function TechStack() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const containerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Pause CSS marquee animations whenever off-screen to avoid wasting GPU frames during scroll
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let headingSplit: SplitType | null = null;
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        headingSplit = createHeadingReveal(".techstack-heading");
      } else {
        gsap.set(".techstack-heading", { opacity: 1, y: 0, scale: 1 });
      }
    }, containerRef);

    return () => {
      headingSplit?.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const row1Items = reducedMotion ? TECH_ROW_1 : TECH_ROW_1_LOOP;
  const row2Items = reducedMotion ? TECH_ROW_2 : TECH_ROW_2_LOOP;
  const playState = isVisible ? "running" : "paused";

  return (
    <section ref={containerRef} className="py-48 w-full bg-[#0A0B0F] relative overflow-x-clip border-t border-white/5 [contain:layout_style]">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-6 mb-28 md:mb-32 text-center">
        <h2 className="text-[clamp(4rem,10vw,8rem)] md:text-[9rem] lg:text-[12rem] font-black font-heading text-[#EDEDF2] tracking-[-0.05em] leading-[0.9]">
          <span className="sr-only">Tech Stack &amp; Tools.</span>
          <span
            aria-hidden="true"
            className="techstack-heading spider-glitch"
            data-text="Tech Stack & Tools."
          >
            Tech Stack {"&"} Tools<span className="text-[#D9A15C]">.</span>
          </span>
        </h2>
      </div>

      {/* Pure compositor fade overlays instead of alpha mask-image over moving rows */}
      <div className="relative w-full flex flex-col gap-6 select-none overflow-hidden pb-10 [contain:layout_style_paint]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[10%] z-10 bg-gradient-to-r from-[#0A0B0F] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[10%] z-10 bg-gradient-to-l from-[#0A0B0F] to-transparent"
        />

        {/* Row 1: Left to right */}
        <div
          style={reducedMotion ? undefined : { animationPlayState: playState }}
          className={`flex gap-6 w-max ${reducedMotion ? "flex-wrap justify-center w-full px-6" : "animate-marquee pause-on-hover will-change-transform"}`}
        >
          {row1Items.map((tech, idx) => (
            <div
              key={`row1-${idx}`}
              aria-hidden={idx >= TECH_ROW_1.length ? true : undefined}
              className="px-6 py-3 rounded-full border border-white/10 bg-[#0F111A] text-[#9A9AA5] text-sm md:text-base font-medium whitespace-nowrap transition-colors hover:text-[#EDEDF2] hover:border-[#D9A15C]/30"
            >
              {tech}
            </div>
          ))}
        </div>

        {/* Row 2: Right to left */}
        <div
          style={reducedMotion ? undefined : { animationPlayState: playState }}
          className={`flex gap-6 w-max ${reducedMotion ? "flex-wrap justify-center w-full px-6 mt-4" : "animate-marquee-reverse pause-on-hover will-change-transform"}`}
        >
          {row2Items.map((tech, idx) => (
            <div
              key={`row2-${idx}`}
              aria-hidden={idx >= TECH_ROW_2.length ? true : undefined}
              className="px-6 py-3 rounded-full border border-white/10 bg-[#0F111A] text-[#9A9AA5] text-sm md:text-base font-medium whitespace-nowrap transition-colors hover:text-[#EDEDF2] hover:border-[#D9A15C]/30"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TechStack);
