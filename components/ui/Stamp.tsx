const tones = {
  right: "border-patina text-patina",
  wrong: "border-brick text-brick-ink",
  depends: "border-sand text-[#8a6410]",
} as const;

/** Verdict Stamp: exactly three words, never a fourth. One per screen. The label comes from the active language. */
export function Stamp({ tone, label, animate = false, className = "" }: { tone: keyof typeof tones; label: string; animate?: boolean; className?: string }) {
  return (
    <span
      className={`inline-block -rotate-5 rounded-md border-[3px] px-4 py-1 font-display text-2xl font-extrabold ${tones[tone]} ${animate ? "stamp-land" : ""} ${className}`}
    >
      {label}
    </span>
  );
}
