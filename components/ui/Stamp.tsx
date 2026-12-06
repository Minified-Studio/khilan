const verdicts = {
  ঠিক: "border-patina text-patina",
  ভুল: "border-brick text-brick-ink",
  "নির্ভর করে": "border-sand text-[#8a6410]",
} as const;

/** Verdict Stamp: exactly three words, never a fourth. One per screen. */
export function Stamp({ verdict, animate = false, className = "" }: { verdict: keyof typeof verdicts; animate?: boolean; className?: string }) {
  return (
    <span
      className={`inline-block -rotate-5 rounded-md border-[3px] px-4 py-1 font-display text-2xl font-extrabold ${verdicts[verdict]} ${animate ? "stamp-land" : ""} ${className}`}
    >
      {verdict}
    </span>
  );
}
