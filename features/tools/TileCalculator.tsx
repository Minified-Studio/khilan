"use client";

import { useState } from "react";
import { NumberField, ResultRow, SelectField, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/format";

const presets = ["12x12", "16x16", "24x24", "12x24", "24x48"];

export function TileCalculator() {
  const { dict } = useI18n();
  const t = dict.tools.tile;
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [size, setSize] = useState("24x24");
  const [tw, setTw] = useState(24);
  const [th, setTh] = useState(24);
  const [waste, setWaste] = useState(10);
  const [perBox, setPerBox] = useState(4);

  const sizes = [
    ...presets.map((p) => {
      const [w, h] = p.split("x");
      return { value: p, label: fmt(t.inch, { w, h }) };
    }),
    { value: "custom", label: t.custom },
  ];

  const [w, h] = size === "custom" ? [tw, th] : size.split("x").map(Number);
  const area = length * width;
  const tileArea = (w * h) / 144; // sq ft per tile
  const tiles = tileArea > 0 ? Math.ceil((area * (1 + waste / 100)) / tileArea) : 0;
  const boxes = perBox > 0 ? Math.ceil(tiles / perBox) : 0;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField id="tile-l" label={t.length} value={length} onChange={setLength} />
        <NumberField id="tile-w" label={t.width} value={width} onChange={setWidth} />
        <div className="sm:col-span-2">
          <SelectField id="tile-size" label={t.size} value={size} onChange={setSize} options={sizes} />
        </div>
        {size === "custom" && (
          <>
            <NumberField id="tile-tw" label={t.tileLength} value={tw} onChange={setTw} />
            <NumberField id="tile-th" label={t.tileWidth} value={th} onChange={setTh} />
          </>
        )}
        <NumberField id="tile-waste" label={t.waste} value={waste} onChange={setWaste} hint={t.wasteHint} />
        <NumberField id="tile-box" label={t.perBox} value={perBox} onChange={setPerBox} hint={t.perBoxHint} />
      </div>
      <ResultPanel>
        <ResultRow label={t.floorArea} value={`${formatNumber.format(area)} ${dict.common.sqft}`} />
        <ResultRow label={t.tileArea} value={`${formatNumber.format(tileArea)} ${dict.common.sqft}`} />
        <ResultRow label={t.needed} value={`${formatNumber.format(tiles)} ${dict.common.pcs}`} big />
        <ResultRow label={t.cartons} value={`${formatNumber.format(boxes)} ${dict.common.pcs}`} />
      </ResultPanel>
    </div>
  );
}
