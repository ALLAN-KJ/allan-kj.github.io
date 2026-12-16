import Link from "next/link";
import MacTerminal from "@/components/sections/MacTerminal";

export default function TerminalPage() {
  return (
    <main className="min-h-screen bg-[#0A0B0F] text-[#EDEDF2] flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xs font-mono uppercase tracking-[0.12em] text-[#9A9AA5] hover:text-[#D9A15C] transition-colors"
          >
            ← Back to Portfolio
          </Link>
        </div>
        <div className="w-full h-[75vh] min-h-[420px]">
          <MacTerminal />
        </div>
      </div>
    </main>
  );
}
