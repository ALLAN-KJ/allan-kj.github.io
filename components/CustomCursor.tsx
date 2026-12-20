"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const INTERACTIVE_SELECTORS =
  "a, button, [role='button'], input, select, textarea, .interactive-3d, .glitch-hover, .spider-glitch";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const ctx = gsap.context(() => {
      gsap.set(cursor, { xPercent: -50, yPercent: -50 });

      const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3" });

      const moveCursor = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };

      const handleMouseOver = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTORS)) {
          gsap.to(cursor, {
            scale: 2,
            backgroundColor: "transparent",
            border: "1px solid #D9A15C",
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      };

      const handleMouseOut = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTORS)) {
          gsap.to(cursor, {
            scale: 1,
            backgroundColor: "#D9A15C",
            border: "0px solid #D9A15C",
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      };

      window.addEventListener("mousemove", moveCursor, { passive: true });
      document.addEventListener("mouseover", handleMouseOver, { passive: true });
      document.addEventListener("mouseout", handleMouseOut, { passive: true });

      return () => {
        window.removeEventListener("mousemove", moveCursor);
        document.removeEventListener("mouseover", handleMouseOver);
        document.removeEventListener("mouseout", handleMouseOut);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 rounded-full bg-primary pointer-events-none z-[9999] mix-blend-difference hidden md:block will-change-transform"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  );
}
