"use client";

import { useState } from "react";
import { NumberField, ResultRow, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";

const DOOR_SQFT = 21; // about 3 ft x 7 ft
const WINDOW_SQFT = 15; // about 3 ft x 5 ft

export function PaintCalculator() {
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
        <NumberField id="paint-l" label="ঘরের দৈর্ঘ্য (ফুট)" value={length} onChange={setLength} />
        <NumberField id="paint-w" label="ঘরের প্রস্থ (ফুট)" value={width} onChange={setWidth} />
        <NumberField id="paint-h" label="ছাদের উচ্চতা (ফুট)" value={height} onChange={setHeight} />
        <NumberField id="paint-coats" label="কয় কোট" value={coats} onChange={setCoats} />
        <NumberField id="paint-doors" label="দরজা (সংখ্যা)" value={doors} onChange={setDoors} hint={`ধরা হয়েছে প্রতিটি ${DOOR_SQFT} বর্গফুট`} />
        <NumberField id="paint-windows" label="জানালা (সংখ্যা)" value={windows} onChange={setWindows} hint={`ধরা হয়েছে প্রতিটি ${WINDOW_SQFT} বর্গফুট`} />
        <div className="sm:col-span-2">
          <NumberField id="paint-cov" label="১ লিটারে কত বর্গফুট (প্রতি কোটে)" value={coverage} onChange={setCoverage}
            hint="রঙের ক্যানের গায়ে লেখা কভারেজ দিন। না জানলে ১০০ ধরা আছে।" />
        </div>
        <label className="flex items-center gap-3 font-medium sm:col-span-2">
          <input type="checkbox" checked={ceiling} onChange={(e) => setCeiling(e.target.checked)} className="h-5 w-5 accent-brick" />
          সিলিংও রঙ করব
        </label>
      </div>
      <ResultPanel>
        <ResultRow label="দেয়ালের মোট আয়তন" value={`${formatNumber.format(walls)} বর্গফুট`} />
        <ResultRow label="রঙযোগ্য আয়তন (দরজা-জানালা বাদে)" value={`${formatNumber.format(paintable)} বর্গফুট`} />
        <ResultRow label="প্রয়োজনীয় রঙ" value={`${formatNumber.format(Math.ceil(litres * 10) / 10)} লিটার`} big />
        <ResultRow label="প্রাইমার (প্রায় সমান পরিমাণ)" value={`${formatNumber.format(Math.ceil(litres * 5) / 10)} লিটার`} />
      </ResultPanel>
    </div>
  );
}
