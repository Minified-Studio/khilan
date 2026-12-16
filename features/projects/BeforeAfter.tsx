"use client";

import { useState } from "react";
import Image from "next/image";

/** Drag (or use arrow keys on) the slider to reveal the "after" image over the "before" image. */
export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[1400/1260] w-full select-none overflow-hidden rounded-md border-2 border-ink bg-plaster">
      <Image src={before} alt={`${alt} (আগে)`} fill unoptimized className="object-contain" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={after} alt={`${alt} (পরে)`} fill unoptimized className="object-contain" />
      </div>
      <span className="absolute left-3 top-3 rounded bg-ink px-2 py-1 font-label text-xs text-plaster">পরে</span>
      <span className="absolute right-3 top-3 rounded bg-brick px-2 py-1 font-label text-xs text-plaster">আগে</span>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-brick" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brick font-bold text-plaster">↔</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="আগে ও পরের তুলনা"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
