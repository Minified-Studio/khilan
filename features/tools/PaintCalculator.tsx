"use client";

import { useState } from "react";
import { NumberField, ResultRow, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/format";

const DOOR_SQFT = 21; // about 3 ft x 7 ft
const WINDOW_SQFT = 15; // about 3 ft x 5 ft

export function PaintCalculator() {
  const { dict } = useI18n();
  const t = dict.tools.paint;
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(10);
  const [doors, setDoors] = useState(1);
  const [windows, setWindows] = useState(2);
  const [coats, setCoats] = useState(2);
  const [coverage, setCoverage] = useState(100);
  const [ceiling, setCeiling] = useState(false);

  const walls = 2 * (length + width) * height;
  const openings = doors * DOOR_SQFT + windows * WINDOW_SQFT;
  const paintable = Math.max(0, walls - openings) + (ceiling ? length * width : 0);
  const litres = coverage > 0 ? (paintable * coats) / coverage : 0;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField id="paint-l" label={t.length} value={length} onChange={setLength} />
        <NumberField id="paint-w" label={t.width} value={width} onChange={setWidth} />
        <NumberField id="paint-h" label={t.height} value={height} onChange={setHeight} />
        <NumberField id="paint-coats" label={t.coats} value={coats} onChange={setCoats} />
        <NumberField id="paint-doors" label={t.doors} value={doors} onChange={setDoors} hint={fmt(t.each, { n: DOOR_SQFT })} />
        <NumberField id="paint-windows" label={t.windows} value={windows} onChange={setWindows} hint={fmt(t.each, { n: WINDOW_SQFT })} />
        <div className="sm:col-span-2">
          <NumberField id="paint-cov" label={t.coverage} value={coverage} onChange={setCoverage} hint={t.coverageHint} />
        </div>
        <label className="flex items-center gap-3 font-medium sm:col-span-2">
          <input type="checkbox" checked={ceiling} onChange={(e) => setCeiling(e.target.checked)} className="h-5 w-5 accent-brick" />
          {t.ceiling}
        </label>
      </div>
      <ResultPanel>
        <ResultRow label={t.wallArea} value={`${formatNumber.format(walls)} ${dict.common.sqft}`} />
        <ResultRow label={t.paintable} value={`${formatNumber.format(paintable)} ${dict.common.sqft}`} />
        <ResultRow label={t.litres} value={`${formatNumber.format(Math.ceil(litres * 10) / 10)} ${t.litreUnit}`} big />
        <ResultRow label={t.primer} value={`${formatNumber.format(Math.ceil(litres * 5) / 10)} ${t.litreUnit}`} />
      </ResultPanel>
    </div>
  );
}
