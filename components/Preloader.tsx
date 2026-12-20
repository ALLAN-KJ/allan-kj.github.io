"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const TARGET = "ALLAN K.J";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%";

export default function Preloader() {
  const [mode, setMode] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const scrambleRef = useRef<HTMLSpanElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = Number(localStorage.getItem("preloader_step") ?? "0") % 3;
    localStorage.setItem("preloader_step", String((saved + 1) % 3));
    const rafId = requestAnimationFrame(() => setMode(saved));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (mode === null) return;
    const container = containerRef.current;
    if (!container) return;

    if (mode === 0) {
      // 1. Split-Curtain Reveal (direct DOM updates: 0 React re-renders during animation)
      const start = performance.now();
      const duration = 2000;
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(eased * 100)).padStart(2, "0");
        }

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          container.style.pointerEvents = "none";
          if (contentRef.current) {
            gsap.to(contentRef.current, { opacity: 0, duration: 0.25, ease: "power2.out" });
          }
          if (topRef.current) {
            gsap.to(topRef.current, { yPercent: -100, duration: 0.75, delay: 0.15, ease: "power4.inOut" });
          }
          if (bottomRef.current) {
            gsap.to(bottomRef.current, {
              yPercent: 100,
              duration: 0.75,
              delay: 0.15,
              ease: "power4.inOut",
              onComplete: () => {
                container.style.display = "none";
              },
            });
          }
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    if (mode === 1) {
      // 2. Text Decryption Scramble (direct DOM updates: 0 React re-renders during animation)
      const start = performance.now();
      const duration = 2000;
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const locked = Math.floor(t * TARGET.length);

        if (scrambleRef.current) {
          scrambleRef.current.textContent = TARGET.split("")
            .map((ch, i) => {
              if (ch === " " || ch === ".") return ch;
              if (i < locked) return ch;
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("");
        }

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          if (scrambleRef.current) scrambleRef.current.textContent = TARGET;
          container.style.pointerEvents = "none";
          gsap.to(container, {
            opacity: 0,
            y: -20,
            duration: 0.55,
            delay: 0.15,
            ease: "power3.inOut",
            onComplete: () => {
              container.style.display = "none";
            },
          });
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    // 3. Expanding Gold Horizon
    const line = lineRef.current;
    const label = labelRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!line || !top || !bottom) return;

    const tl = gsap.timeline();
    tl.fromTo(line, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 1.5, ease: "power3.inOut" })
      .to([line, label].filter(Boolean), { opacity: 0, duration: 0.2 })
      .to(
        top,
        {
          yPercent: -100,
          duration: 0.7,
          ease: "power4.inOut",
          onStart: () => {
            container.style.pointerEvents = "none";
          },
        },
        "<"
      )
      .to(
        bottom,
        {
          yPercent: 100,
          duration: 0.7,
          ease: "power4.inOut",
          onComplete: () => {
            container.style.display = "none";
          },
        },
        "<"
      );

    return () => {
      tl.kill();
    };
  }, [mode]);

  if (mode === null) return null;

  return (
    <div
      ref={containerRef}
      className="preloader-container fixed inset-0 z-[100] pointer-events-auto select-none"
      role="status"
      aria-label="Loading portfolio"
    >
      {mode === 0 && (
        <>
          <div ref={topRef} className="absolute top-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div ref={bottomRef} className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div ref={contentRef} className="relative z-10 h-full flex flex-col items-center justify-center">
            <p className="text-sm md:text-base font-mono font-bold uppercase tracking-[0.28em] text-[#9A9AA5] mb-4">
              Allan K.J
            </p>
            <div
              className="text-[clamp(6rem,18vw,14rem)] font-black font-heading tracking-[-0.05em] text-[#EDEDF2] tabular-nums leading-none"
              aria-hidden="true"
            >
              <span ref={countRef}>00</span>
              <span className="text-[#D9A15C]">%</span>
            </div>
          </div>
        </>
      )}

      {mode === 1 && (
        <div className="h-full w-full flex items-center justify-center bg-[#0A0B0F]">
          <div
            className="text-5xl md:text-8xl font-black font-heading tracking-[0.08em] text-[#EDEDF2]"
            aria-hidden="true"
          >
            <span ref={scrambleRef}>{TARGET}</span>
            <span className="text-[#D9A15C]">_</span>
          </div>
        </div>
      )}

      {mode === 2 && (
        <>
          <div ref={topRef} className="absolute top-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div ref={bottomRef} className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div ref={lineRef} className="absolute top-1/2 left-0 right-0 h-[3px] -translate-y-1/2 bg-[#D9A15C] origin-center z-10" />
          <div ref={labelRef} className="relative z-10 h-full flex items-center justify-center pointer-events-none">
            <span className="-translate-y-14 text-4xl md:text-7xl font-black font-heading tracking-[0.06em] text-[#EDEDF2]/90">
              ALLAN K.J
            </span>
          </div>
        </>
      )}
    </div>
  );
}
