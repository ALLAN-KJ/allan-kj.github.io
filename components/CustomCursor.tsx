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
      gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

      let visible = false;
      const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3" });

      const moveCursor = (e: MouseEvent) => {
        if (!visible) {
          visible = true;
          gsap.set(cursor, { x: e.clientX, y: e.clientY, opacity: 1 });
          return;
        }
        xTo(e.clientX);
        yTo(e.clientY);
      };

      const handleMouseOver = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTORS)) {
          gsap.to(cursor, {
            scale: 2,
            backgroundColor: "rgba(217, 161, 92, 0.12)",
            duration: 0.25,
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
            duration: 0.25,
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
      aria-hidden="true"
      className="fixed top-0 left-0 w-4 h-4 rounded-full border border-[#D9A15C] bg-[#D9A15C] pointer-events-none z-[9999] hidden md:block will-change-transform opacity-0"
    />
  );
}
