"use client";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LINKS = [
  { name: "Home", href: "#hero", id: "hero" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Credentials", href: "#education", id: "education" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Competitions", href: "#competitions", id: "competitions" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [isLight, setIsLight] = useState(false);
  const transitionStepRef = useRef(0);
  const lastToggleRef = useRef(0);
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      const rafId = requestAnimationFrame(() => setIsLight(true));
      return () => cancelAnimationFrame(rafId);
    }
  }, []);

  const toggleTheme = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const now = Date.now();
    if (now - lastToggleRef.current < 1000) return;
    lastToggleRef.current = now;

    const btnRect = e.currentTarget.getBoundingClientRect();

    const apply = () => {
      const nextLight = document.documentElement.classList.toggle("light");
      localStorage.setItem("theme", nextLight ? "light" : "dark");
      setIsLight(nextLight);
    };

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }

    const x = btnRect.left + btnRect.width / 2;
    const y = btnRect.top + btnRect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const step = transitionStepRef.current;
    transitionStepRef.current = (step + 1) % 4;

    const transition = document.startViewTransition(apply);
    try {
      await transition.ready;

      if (step === 0) {
        // 1. Circle Ripple from toggle button
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } else if (step === 1) {
        // 2. Diagonal Polygon Wipe
        document.documentElement.animate(
          {
            clipPath: [
              "polygon(50% -71%, -50% 71%, -50% 71%, 50% -71%)",
              "polygon(50% -71%, -50% 71%, 50% 171%, 171% 50%)",
            ],
          },
          {
            duration: 1000,
            easing: "cubic-bezier(0.76, 0.32, 0.29, 0.99)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } else if (step === 2) {
        // 3. Soft Blur & Scale Fade (subtle blur)
        document.documentElement.animate(
          {
            opacity: [1, 0],
            filter: ["blur(0px)", "blur(3px)"],
            transform: ["scale(1)", "scale(0.99)"],
          },
          {
            duration: 1000,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-old(root)",
          }
        );
        document.documentElement.animate(
          {
            opacity: [0, 1],
            filter: ["blur(3px)", "blur(0px)"],
            transform: ["scale(1.01)", "scale(1)"],
          },
          {
            duration: 1000,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } else {
        // 4. Slow Horizontal Line Wipe (right-to-left / left-to-right)
        document.documentElement.animate(
          {
            clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
          },
          {
            duration: 1000,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      }
    } catch {
      // Fallback if transition is aborted
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggers: ScrollTrigger[] = [];

    // Single GSAP/ScrollTrigger pass driving header backdrop & progress bar (no competing Framer Motion scroll RAF)
    const setOverlayOpacity = navOverlayRef.current
      ? gsap.quickSetter(navOverlayRef.current, "opacity")
      : null;
    const setProgressScale = progressBarRef.current
      ? gsap.quickSetter(progressBarRef.current, "scaleX")
      : null;

    if (setOverlayOpacity) {
      triggers.push(
        ScrollTrigger.create({
          start: 0,
          end: 100,
          onUpdate: (self) => {
            setOverlayOpacity(self.progress);
            if (self.scroll() < 120) setActiveId("hero");
          },
          onLeaveBack: () => setActiveId("hero"),
        })
      );
      setOverlayOpacity(Math.min(1, Math.max(0, window.scrollY / 100)));
    }

    if (setProgressScale) {
      triggers.push(
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => setProgressScale(self.progress),
        })
      );
    }

    // Bulletproof live scroll-spy using IntersectionObserver (immune to GSAP pinSpacing offsets)
    const sectionIds = ["hero", "projects", "experience", "education", "certifications", "skills", "competitions", "contact"];
    const targetToNav: Record<string, string> = {
      hero: "hero",
      projects: "projects",
      experience: "experience",
      education: "education",
      certifications: "education",
      skills: "skills",
      competitions: "competitions",
      contact: "contact",
    };

    const visibleMap = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        });
        for (const id of sectionIds) {
          if (visibleMap.get(id)) {
            setActiveId(targetToNav[id]);
            return;
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      io.disconnect();
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 lg:px-10 2xl:px-16 border-b border-primary/20 shadow-lg shadow-black/20"
      >
        <div
          ref={navOverlayRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 -z-10 bg-[#0A0A0B]/88 backdrop-blur-md will-change-[opacity] transform-gpu"
        />
        <div className="text-sm font-semibold font-heading text-[#EDEDF2] tracking-[0.06em] uppercase hover:text-[#D9A15C] transition-colors">
          ALLAN K.J
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2 lg:gap-6 xl:gap-8">
          <nav className="flex gap-1.5 lg:gap-4 xl:gap-6">
            {LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  id={`nav-${link.id}`}
                  className={`nav-link text-[0.65rem] lg:text-[0.7rem] font-medium tracking-[0.08em] lg:tracking-[0.12em] uppercase transition-colors duration-200 p-1.5 lg:p-2 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm whitespace-nowrap ${isActive ? "text-[#D9A15C]" : "text-[#9A9AA5] hover:text-[#EDEDF2]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Social Icons & Resume Download */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-4 lg:pl-6">
            <a
              href="https://github.com/ALLAN-KJ"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A9AA5] hover:text-[#EDEDF2] transition-colors p-2 inline-flex items-center justify-center focus-visible:text-[#EDEDF2] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm"
              aria-label="GitHub Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/allan-k-j-21389838a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A9AA5] hover:text-[#D9A15C] transition-colors p-2 inline-flex items-center justify-center focus-visible:text-[#D9A15C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <button
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              className="text-[#9A9AA5] hover:text-[#D9A15C] transition-colors p-2 inline-flex items-center justify-center focus-visible:text-[#D9A15C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm cursor-pointer"
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1 md:hidden z-[60]">
          <button
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="text-[#9A9AA5] hover:text-[#D9A15C] transition-colors p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center focus-visible:text-[#D9A15C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm cursor-pointer"
          >
            {isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <button
            className="p-2 text-white hover:text-primary transition-colors flex flex-col justify-center items-center gap-1.5 w-12 h-12"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <motion.span animate={isOpen ? { rotate: 45, y: 8, backgroundColor: "#D9A15C" } : { rotate: 0, y: 0, backgroundColor: "#FFFFFF" }} className="w-6 h-0.5 block transition-transform"></motion.span>
            <motion.span animate={isOpen ? { opacity: 0 } : { opacity: 1, backgroundColor: "#FFFFFF" }} className="w-6 h-0.5 block transition-opacity"></motion.span>
            <motion.span animate={isOpen ? { rotate: -45, y: -8, backgroundColor: "#D9A15C" } : { rotate: 0, y: 0, backgroundColor: "#FFFFFF" }} className="w-6 h-0.5 block transition-transform"></motion.span>
          </button>
        </div>

        {/* Progress Bar (compositor-only scaleX driven by Lenis/GSAP tick) */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D9A15C]/70 origin-left will-change-transform"
        />
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-4 sm:gap-6 pt-24 pb-8 overflow-y-auto md:hidden"
          >
            {LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  id={`mobile-nav-${link.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium tracking-[0.12em] uppercase transition-colors duration-200 min-h-[44px] flex items-center justify-center p-4 w-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9A15C]/50 rounded-sm ${isActive ? "text-[#D9A15C]" : "text-[#9A9AA5] hover:text-[#D9A15C]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="flex items-center gap-6 mt-4 pt-6 border-t border-white/10">
              <a
                href="https://github.com/ALLAN-KJ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9A9AA5] hover:text-[#EDEDF2] transition-colors p-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em]"
                aria-label="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/allan-k-j-21389838a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9A9AA5] hover:text-[#D9A15C] transition-colors p-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em]"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
