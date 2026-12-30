"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";

interface TerminalEntry {
  id: string;
  type: "system" | "command";
  command?: string;
  output?: string;
}

const COMMAND_DATA: Record<string, string> = {
  help: `Available commands:

  whoami           Personal & academic info
  skills           Languages, frameworks, tools
  experience       Internships & roles
  projects         Selected builds
  education        Academic background
  certifications   Professional credentials
  competitions     Hackathons & challenges
  contact          Reach out
  resume           Download PDF resume
  clear            Clear terminal
  help             Show this list`,

  whoami: `ALLAN K J (ID: URK25CS6018)
B.Tech CSE (Cybersecurity) @ Karunya Institute of Technology and Sciences
Coimbatore, India | Expected May 2029 | CGPA: 7.06 / 10`,

  skills: `Frameworks: Next.js, React, Three.js, Tailwind CSS, GSAP, Node.js
Languages : Python, TypeScript, JavaScript, C, Java, HTML5 & CSS3
Tools/Sec : Cybersecurity, Linux SysAdmin, Docker, Git, Groq API, IoT`,

  experience: `1. ZF Group — IT Security & Networking Intern (Jun 2 – Jul 3, 2026 | Coimbatore)
2. Conesta Forge — 5-Day AI Build Sprint, #33 Leaderboard / Score 1,391 (Jun 21 – 26, 2026)
3. Qaroo — Software Intern, Full-Stack & API Integration (Jun 1 – 20, 2026)`,

  projects: `1. SIH 2026 (IPsec Sentinel, PS 26160) -> https://sih-2026-frontend-eight.vercel.app
2. Interactive Portfolio -> https://allan-kj.github.io/ (This Site)
3. Student LMS Platform  -> https://student-lms-vds8.onrender.com/
4. ProofAnalyst (Hacknex)-> https://github.com/ALLAN-KJ/HACKNEX (AI CSV scanner & pandas sandbox)
5. Cognitive Echo        -> 24-hr voice analyzer prototype (Aurelion Hackathon, ElevenLabs API)
6. GHOST Voice Assistant -> Desktop AI assistant for WhatsApp & browser automation
7. 3D Education Website  -> Interactive book-geometry learning platform`,

  education: `B.Tech — Computer Science & Engineering (Specialisation: Cybersecurity)
Karunya Institute of Technology and Sciences, Coimbatore, India
Expected: May 2029 | CGPA: 7.06 / 10`,

  certifications: `Accredited Certifications:
- Google Cloud Certified — Generative AI Leader
- Red Hat System Administration I (RH124 v10)
- Oracle Java Foundations (1Z0-811)
- IBM Artificial Intelligence Fundamentals
- Cisco Introduction to IoT
- NPTEL Privacy & Security in Online Social Media (Elite, 67%)

Workshops:
- EC-Council Cybersecurity Workshop (1 CPE)
- AIORI-3 Internet Measurements Workshop (MeitY / NIXI & APNIC)`,

  competitions: `1. Smart India Hackathon (SIH) 2026 — PS 26160: Built & deployed IPsec Sentinel (AI-powered IPsec VPN analyzer with XGBoost & PQC scoring)
2. Mindkraft 2026 — Hashes over Roses 3.0, Crypto Crime 2.0, IoT Inferno
3. Hacknex Hackathon 2026 — Built ProofAnalyst (AI CSV scanner & pandas sandbox with Gemini 2.0 Flash, FastAPI & React)
4. Aurelion Hackathon (Feb 2026) — Built The "Cognitive Echo" Sentinel (24-hr voice analyzer prototype with HTML/CSS/JS, Python & ElevenLabs API)`,

  contact: `Email   : allan22kj@gmail.com
GitHub  : github.com/ALLAN-KJ
LinkedIn: linkedin.com/in/allan-k-j-21389838a`,

  resume: `Initiating download: Allan_KJ_Resume.pdf
Direct link: /resume.pdf`,
};

const URL_SPLIT_REGEX = /(https?:\/\/[^\s]+)/g;
const URL_TEST_REGEX = /^https?:\/\/[^\s]+$/;
const WELCOME_TEXT = "Welcome to allan@portfolio\nType `help` to see available commands.";

function renderTextWithLinks(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(URL_SPLIT_REGEX);
    return (
      <div key={i} className="min-h-[1.4em] whitespace-pre-wrap text-left">
        {parts.map((part, j) => {
          if (URL_TEST_REGEX.test(part)) {
            return (
              <a
                key={j}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#60A5FA] transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                {part}
              </a>
            );
          }
          return part;
        })}
      </div>
    );
  });
}

function HeroTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [welcomeText, setWelcomeText] = useState("");

  const [inputVal, setInputVal] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number | null>(null);
  const draftRef = useRef("");

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let i = 1;

    const step = () => {
      if (cancelled) return;
      setWelcomeText(WELCOME_TEXT.slice(0, i));
      if (i < WELCOME_TEXT.length) {
        i += 1;
        timerId = setTimeout(step, 28);
      }
    };
    timerId = setTimeout(step, 28);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, []);

  // Auto-scroll to bottom and only trap desktop wheel scroll when output overflows
  useEffect(() => {
    const el = terminalBodyRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    if (el.scrollHeight > el.clientHeight) {
      el.setAttribute("data-lenis-prevent-wheel", "");
    } else {
      el.removeAttribute("data-lenis-prevent-wheel");
    }
  }, [entries]);

  const handleTerminalClick = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName.toLowerCase() !== "a") {
      inputRef.current?.focus();
    }
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const raw = inputVal;
      const trimmed = raw.trim();

      if (trimmed === "") {
        setEntries((prev) => [
          ...prev,
          {
            id: `empty-${Date.now()}-${Math.random()}`,
            type: "command",
            command: "",
            output: "",
          },
        ]);
        setInputVal("");
        setHistoryPointer(null);
        return;
      }

      // Add to command history
      setCmdHistory((prev) => [...prev, raw]);
      setHistoryPointer(null);

      if (trimmed.toLowerCase() === "clear") {
        setEntries([]);
        setInputVal("");
        return;
      }

      if (trimmed.toLowerCase() === "resume") {
        const link = document.createElement("a");
        link.href = "/resume.pdf";
        link.download = "Allan_KJ_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      const match = COMMAND_DATA[trimmed.toLowerCase()];
      const output =
        match !== undefined
          ? match
          : `bash: ${trimmed}: command not found. Type 'help' for available commands.`;

      setEntries((prev) => [
        ...prev,
        {
          id: `cmd-${Date.now()}-${Math.random()}`,
          type: "command",
          command: raw,
          output,
        },
      ]);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;

      if (historyPointer === null) {
        draftRef.current = inputVal;
        const newIdx = cmdHistory.length - 1;
        setHistoryPointer(newIdx);
        setInputVal(cmdHistory[newIdx]);
      } else if (historyPointer > 0) {
        const newIdx = historyPointer - 1;
        setHistoryPointer(newIdx);
        setInputVal(cmdHistory[newIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPointer === null) return;

      if (historyPointer < cmdHistory.length - 1) {
        const newIdx = historyPointer + 1;
        setHistoryPointer(newIdx);
        setInputVal(cmdHistory[newIdx]);
      } else {
        setHistoryPointer(null);
        setInputVal(draftRef.current);
      }
    }
  };

  return (
    <div
      data-no-invert
      onClick={handleTerminalClick}
      className="w-full max-w-[540px] 2xl:max-w-[640px] h-[380px] sm:h-[420px] 2xl:h-[480px] bg-[#0D1017] border border-[#1E232E] rounded-xl shadow-2xl flex flex-col overflow-hidden font-mono text-[12px] sm:text-[13.5px] 2xl:text-[14.5px] leading-relaxed text-left cursor-text"
    >
      {/* Top Title Bar */}
      <div className="bg-[#161922] border-b border-[#1E232E] px-4 py-2.5 flex items-center justify-between select-none">
        {/* Left: Traffic light dots */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block" />
        </div>
        {/* Right: Window title */}
        <div className="text-[11px] sm:text-xs text-[#6B7280] tracking-tight truncate pl-2">
          allan@portfolio — bash
        </div>
      </div>

      {/* Body & Output Area */}
      <div
        ref={terminalBodyRef}
        style={{ colorScheme: "dark" }}
        className={`flex-1 p-4 sm:p-5 text-[#E5E7EB] space-y-3 text-left touch-pan-y overscroll-y-auto! ${
          entries.length > 0 ? "overflow-y-auto" : "overflow-y-hidden"
        }`}
      >
        {/* Permanent Welcome Message */}
        <div className="whitespace-pre-wrap font-mono text-left">
          {welcomeText}
        </div>

        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1 text-left">
            {entry.type === "command" && (
              <div className="flex items-center gap-2 text-left">
                <span className="text-[#3B82F6] select-none font-bold">➜</span>
                <span className="text-[#60A5FA]">
                  ~{entry.command ? ` ${entry.command}` : ""}
                </span>
              </div>
            )}
            {entry.output && (
              <div className="whitespace-pre-wrap font-mono text-left">
                {renderTextWithLinks(entry.output)}
              </div>
            )}
          </div>
        ))}

        {/* Active Input Line */}
        <div className="flex items-center gap-2 pt-1 text-left">
          <span className="text-[#22C55E] select-none font-bold">➜</span>
          <span className="text-[#60A5FA] select-none">~</span>
          <input
            id="terminal-input"
            name="terminal-input"
            aria-label="Terminal input"
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="text-[#E5E7EB] caret-[#E5E7EB] outline-none bg-transparent flex-1 font-mono text-[12px] sm:text-[13.5px] p-0 m-0 border-none shadow-none ring-0 focus:ring-0 text-left"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

export default memo(HeroTerminal);
