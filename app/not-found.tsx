"use client";

import Link from "next/link";
import { useState } from "react";

const LEVER_POS = { x: 92, y: 10 };

export default function NotFound() {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [lightsOn, setLightsOn] = useState(false);

  const leverVisible =
    lightsOn || Math.hypot(pos.x - LEVER_POS.x, pos.y - LEVER_POS.y) < 16;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      className={`relative min-h-screen transition-colors duration-1000 flex flex-col items-center justify-center px-6 text-center overflow-hidden select-none ${
        lightsOn ? "bg-[#F4F1EA] text-[#111218]" : "bg-[#0A0B0F] text-[#EDEDF2]"
      }`}
    >
      {/* Spotlight-revealed giant 404 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading font-black text-[clamp(10rem,34vw,26rem)] leading-none tracking-[-0.06em] text-transparent bg-clip-text transition-all duration-700"
        style={{
          backgroundImage: lightsOn
            ? "linear-gradient(to bottom, rgba(217, 161, 92, 0.35), rgba(17, 18, 24, 0.08))"
            : `radial-gradient(circle 240px at ${pos.x}% ${pos.y}%, rgba(217, 161, 92, 0.45), rgba(237, 237, 242, 0.08) 58%, transparent 100%)`,
        }}
      >
        404
      </div>

      {/* Hidden top-right mechanical lever (revealed by cursor spotlight) */}
      <button
        onClick={() => setLightsOn((prev) => !prev)}
        aria-label={lightsOn ? "Pull lever up to turn lights off" : "Pull lever down to turn lights on"}
        className={`fixed top-7 right-8 z-20 w-10 h-16 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
          lightsOn
            ? "bg-[#E5DFD3] border-[#111218]/20 shadow-md"
            : "bg-[#12141C] border-white/15 hover:border-[#D9A15C]/50"
        } ${leverVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        {/* Vertical slot */}
        <div className="relative w-1.5 h-10 rounded-full bg-black/50 flex justify-center">
          {/* Lever arm */}
          <div
            className={`absolute w-1 h-6 rounded-full bg-[#9A9AA5] transition-all duration-300 origin-center ${
              lightsOn ? "top-4" : "top-0"
            }`}
          />
          {/* Lever knob */}
          <div
            className={`absolute w-4 h-2.5 -left-[5px] rounded-sm transition-all duration-300 shadow ${
              lightsOn
                ? "top-8 bg-[#D9A15C] shadow-[0_0_12px_rgba(217,161,92,0.8)]"
                : "top-0 bg-[#D9A15C]"
            }`}
          />
        </div>
      </button>

      {/* Foreground minimal editorial copy */}
      <div className="relative z-10 flex flex-col items-center">
        <p
          className={`text-xs font-mono uppercase tracking-[0.22em] mb-4 ${
            lightsOn ? "text-[#7A5628]" : "text-[#9A9AA5]"
          }`}
        >
          Error 404
        </p>
        <h1 className="text-4xl md:text-6xl font-black font-heading tracking-[-0.04em] mb-10">
          {lightsOn ? "Lights back on" : "Nothing here"}
          <span className="text-[#D9A15C]">.</span>
        </h1>
        <Link
          href="/"
          className={`px-6 py-3 rounded-full border transition-all duration-300 text-xs font-semibold uppercase tracking-[0.12em] ${
            lightsOn
              ? "border-[#111218]/25 bg-[#111218] text-[#F4F1EA] hover:bg-[#D9A15C] hover:text-[#111218] hover:border-[#D9A15C]"
              : "border-[#D9A15C]/40 bg-[#D9A15C]/10 text-[#D9A15C] hover:bg-[#D9A15C]/20 hover:border-[#D9A15C]"
          }`}
        >
          ← Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
