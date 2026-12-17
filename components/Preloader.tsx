"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

const TARGET = "ALLAN K.J";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%";

export default function Preloader() {
  const [mode, setMode] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [display, setDisplay] = useState(TARGET);

  useEffect(() => {
    const saved = Number(localStorage.getItem("preloader_step") ?? "0") % 3;
    localStorage.setItem("preloader_step", String((saved + 1) % 3));
    setMode(saved);
  }, []);

  useEffect(() => {
    if (mode === null) return;

    const container = document.querySelector(".preloader-container") as HTMLElement;
    if (!container) return;

    if (mode === 0) {
      // 1. Split-Curtain Reveal
      const start = performance.now();
      const duration = 2000;
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(eased * 100));

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          const top = document.querySelector(".preloader-top") as HTMLElement;
          const bottom = document.querySelector(".preloader-bottom") as HTMLElement;
          const content = document.querySelector(".preloader-content") as HTMLElement;
          container.style.pointerEvents = "none";
          gsap.to(content, { opacity: 0, duration: 0.25, ease: "power2.out" });
          gsap.to(top, { yPercent: -100, duration: 0.75, delay: 0.15, ease: "power4.inOut" });
          gsap.to(bottom, {
            yPercent: 100,
            duration: 0.75,
            delay: 0.15,
            ease: "power4.inOut",
            onComplete: () => {
              container.style.display = "none";
            },
          });
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    if (mode === 1) {
      // 2. Text Decryption Scramble
      const start = performance.now();
      const duration = 2000;
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const locked = Math.floor(t * TARGET.length);

        const next = TARGET.split("")
          .map((ch, i) => {
            if (ch === " " || ch === ".") return ch;
            if (i < locked) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        setDisplay(next);

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(TARGET);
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
    const line = document.querySelector(".preloader-line") as HTMLElement;
    const label = document.querySelector(".preloader-horizon-label") as HTMLElement;
    const top = document.querySelector(".preloader-top") as HTMLElement;
    const bottom = document.querySelector(".preloader-bottom") as HTMLElement;
    if (!line || !top || !bottom) return;

    const tl = gsap.timeline();
    tl.fromTo(
      line,
      { scaleX: 0, opacity: 1 },
      { scaleX: 1, duration: 1.5, ease: "power3.inOut" }
    )
      .to([line, label], { opacity: 0, duration: 0.2 })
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
      className="preloader-container fixed inset-0 z-[100] pointer-events-auto select-none"
      role="status"
      aria-label="Loading portfolio"
    >
      {mode === 0 && (
        <>
          <div className="preloader-top absolute top-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div className="preloader-bottom absolute bottom-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div className="preloader-content relative z-10 h-full flex flex-col items-center justify-center">
            <p className="text-sm md:text-base font-mono font-bold uppercase tracking-[0.28em] text-[#9A9AA5] mb-4">
              Allan K.J
            </p>
            <div
              className="text-[clamp(6rem,18vw,14rem)] font-black font-heading tracking-[-0.05em] text-[#EDEDF2] tabular-nums leading-none"
              aria-hidden="true"
            >
              {String(count).padStart(2, "0")}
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
            {display}
            <span className="text-[#D9A15C]">_</span>
          </div>
        </div>
      )}

      {mode === 2 && (
        <>
          <div className="preloader-top absolute top-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div className="preloader-bottom absolute bottom-0 left-0 right-0 h-1/2 bg-[#0A0B0F]" />
          <div className="preloader-line absolute top-1/2 left-0 right-0 h-[3px] -translate-y-1/2 bg-[#D9A15C] origin-center z-10" />
          <div className="preloader-horizon-label relative z-10 h-full flex items-center justify-center pointer-events-none">
            <span className="-translate-y-14 text-4xl md:text-7xl font-black font-heading tracking-[0.06em] text-[#EDEDF2]/90">
              ALLAN K.J
            </span>
          </div>
        </>
      )}
    </div>
  );
}
