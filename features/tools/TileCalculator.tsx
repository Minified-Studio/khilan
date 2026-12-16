"use client";

import { useState } from "react";
import { NumberField, ResultRow, SelectField, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";

const sizes = [
  { value: "12x12", label: "১২ × ১২ ইঞ্চি" },
  { value: "16x16", label: "১৬ × ১৬ ইঞ্চি" },
  { value: "24x24", label: "২৪ × ২৪ ইঞ্চি" },
  { value: "12x24", label: "১২ × ২৪ ইঞ্চি" },
  { value: "24x48", label: "২৪ × ৪৮ ইঞ্চি" },
  { value: "custom", label: "নিজের মাপ" },
];

export function TileCalculator() {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [size, setSize] = useState("24x24");
  const [tw, setTw] = useState(24);
  const [th, setTh] = useState(24);
  const [waste, setWaste] = useState(10);
  const [perBox, setPerBox] = useState(4);

  const [w, h] = size === "custom" ? [tw, th] : size.split("x").map(Number);
  const area = length * width;
  const tileArea = (w * h) / 144; // sq ft per tile
  const tiles = tileArea > 0 ? Math.ceil((area * (1 + waste / 100)) / tileArea) : 0;
  const boxes = perBox > 0 ? Math.ceil(tiles / perBox) : 0;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField id="tile-l" label="ঘরের দৈর্ঘ্য (ফুট)" value={length} onChange={setLength} />
        <NumberField id="tile-w" label="ঘরের প্রস্থ (ফুট)" value={width} onChange={setWidth} />
        <div className="sm:col-span-2">
          <SelectField id="tile-size" label="টাইলসের মাপ" value={size} onChange={setSize} options={sizes} />
        </div>
        {size === "custom" && (
          <>
            <NumberField id="tile-tw" label="টাইলসের দৈর্ঘ্য (ইঞ্চি)" value={tw} onChange={setTw} />
            <NumberField id="tile-th" label="টাইলসের প্রস্থ (ইঞ্চি)" value={th} onChange={setTh} />
          </>
        )}
        <NumberField id="tile-waste" label="অপচয় (%)" value={waste} onChange={setWaste} hint="কাটাছেঁড়া ও ভাঙার জন্য সাধারণত ৫–১০%, কোণাকুণি বসালে বেশি।" />
        <NumberField id="tile-box" label="প্রতি কার্টনে টাইলস" value={perBox} onChange={setPerBox} hint="কার্টনের গায়ে লেখা থাকে।" />
      </div>
      <ResultPanel>
        <ResultRow label="মেঝের আয়তন" value={`${formatNumber.format(area)} বর্গফুট`} />
        <ResultRow label="প্রতি টাইলসের আয়তন" value={`${formatNumber.format(tileArea)} বর্গফুট`} />
        <ResultRow label="প্রয়োজনীয় টাইলস" value={`${formatNumber.format(tiles)} টি`} big />
        <ResultRow label="কার্টন" value={`${formatNumber.format(boxes)} টি`} />
      </ResultPanel>
    </div>
  );
}
