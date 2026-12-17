export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0A0B0F] text-[#EDEDF2] flex flex-col items-center justify-center gap-4">
      <div className="w-8 h-8 rounded-full border-2 border-[#D9A15C]/25 border-t-[#D9A15C] animate-spin" />
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9AA5]">
        Loading
      </p>
    </div>
  );
}
