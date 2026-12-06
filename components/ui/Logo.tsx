/** Placeholder arch + keystone. Replace the <svg> with your real SVG asset. */
export function ArchMark({ className = "h-8 w-8", keystone = "#c9402a", color = "currentColor" }) {
  return (
    <svg viewBox="0 0 40 44" className={className} aria-hidden>
      <path d="M6 44V20a14 14 0 0 1 28 0v24" fill="none" stroke={color} strokeWidth="7" />
      <rect x="16" y="3" width="8" height="10" fill={keystone} />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const c = tone === "dark" ? "text-plaster" : "text-ink";
  return (
    <span className={`flex items-center gap-3 ${c}`}>
      <ArchMark className="h-9 w-8" />
      <span className="leading-none">
        <span className="block font-display text-2xl font-extrabold">খিলান</span>
        <span className="mt-1 block font-num text-[10px] font-medium tracking-[0.3em]">KHILAN STUDIO</span>
      </span>
    </span>
  );
}
