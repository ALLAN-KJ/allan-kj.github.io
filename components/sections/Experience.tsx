"use client";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type SplitType from "split-type";
import { createHeadingReveal } from "@/lib/scroll-reveal";

const EXPERIENCES = [
  {
    company: "ZF Group (ZF Friedrichshafen AG)",
    role: "IT Security & Networking Intern",
    date: "June 2 – July 3, 2026",
    location: "In-Person | Coimbatore, India",
    description:
      "Worked with the IT security and operations team at a global automotive technology company. Learned basic cybersecurity concepts and core networking topics, including subnetting, routers and switches, and DNS.",
  },
  {
    company: "Conesta Forge (powered by Fludigo)",
    role: "5-Day AI Build Sprint",
    date: "June 21 – 26, 2026",
    location: "Remote",
    description:
      "Built and shipped 'Tool Finder' solo, from blank idea to live product in five days under a hard deadline. Finished with a Forge Score of 1,391, placing #33 on the program leaderboard.",
  },
  {
    company: "Qaroo",
    role: "Software Intern",
    date: "June 1 – 20, 2026",
    location: "Remote",
    description:
      "Completed a three-week internship covering the fundamentals of full-stack development and API integration for student platforms.",
  },
];

function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia(containerRef);

    mm.add(
      {
        isReduced: "(prefers-reduced-motion: reduce)",
        isNormal: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isReduced } = context.conditions as { isReduced: boolean; isNormal: boolean };
        let headingSplit: SplitType | null = null;

        if (isReduced) {
          itemsRef.current.forEach((item) => {
            if (!item) return;
            const textElement = item.querySelector(".reveal-text");
            const dotElement = item.querySelector(".timeline-dot");
            if (textElement) gsap.set(textElement, { opacity: 1, y: 0, scale: 1 });
            if (dotElement) gsap.set(dotElement, { opacity: 1, scale: 1, backgroundColor: "#D9A15C" });
          });
          gsap.set(".experience-heading", { opacity: 1, y: 0, scale: 1 });
        } else {
          itemsRef.current.forEach((item) => {
            if (!item) return;

            const textElement = item.querySelector(".reveal-text");
            const dotElement = item.querySelector(".timeline-dot");

            if (textElement && dotElement) {
              gsap.fromTo(
                textElement,
                { opacity: 0, y: 30, scale: 0.98 },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  ease: "back.out(1.3)",
                  duration: 0.75,
                  scrollTrigger: {
                    trigger: item,
                    start: "top 88%",
                    once: true,
                  },
                }
              );

              gsap.fromTo(
                dotElement,
                { scale: 0, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  backgroundColor: "#D9A15C",
                  ease: "back.out(2.2)",
                  duration: 0.6,
                  scrollTrigger: {
                    trigger: item,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            }
          });

          headingSplit = createHeadingReveal(".experience-heading");
        }

        return () => {
          headingSplit?.revert();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-48 w-full bg-[#0A0B0F] relative overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-6 relative z-10">
        <h2 className="text-[clamp(2.4rem,9.5vw,8rem)] md:text-[9rem] lg:text-[12rem] font-black font-heading text-[#EDEDF2] mb-28 md:mb-32 text-center tracking-[-0.05em] leading-[0.9] whitespace-nowrap">
          <span className="sr-only">Experience.</span>
          <span aria-hidden="true" className="experience-heading spider-glitch" data-text="Experience.">
            Experience<span className="text-[#D9A15C]">.</span>
          </span>
        </h2>

        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-12">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              ref={(el) => {
                itemsRef.current[idx] = el;
              }}
              className="mb-24 relative pl-10 md:pl-16 group"
            >
              <div className="timeline-dot absolute -left-[11px] top-2 w-4 h-4 rounded-full border-2 border-[#D9A15C]/60 bg-[#0A0B0F] z-10 transition-all duration-500 group-hover:border-[#D9A15C] group-hover:bg-[#D9A15C]/20" />

              <div className="reveal-text transition-transform duration-500 group-hover:translate-x-1">
                <p className="text-[#D9A15C] font-medium tracking-[0.12em] uppercase text-xs mb-4">
                  {exp.date}
                </p>
                <h3
                  className="spider-glitch text-2xl md:text-3xl font-bold font-heading text-[#EDEDF2] mb-3 tracking-[-0.02em]"
                  data-text={exp.company}
                >
                  {exp.company}
                </h3>
                <p className="text-[#EDEDF2] text-base md:text-lg font-medium leading-[1.7] mb-3">{exp.role}</p>
                {exp.description && (
                  <p className="text-[#9A9AA5] text-sm md:text-base font-normal leading-[1.7]">{exp.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Experience);
