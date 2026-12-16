"use client";

import { useState } from "react";
import { NumberField, ResultRow, SelectField, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";

export function LandConverter() {
  const [value, setValue] = useState(5);
  const [unit, setUnit] = useState("katha");
  const [kathaSqft, setKathaSqft] = useState(720);

  // Square feet per unit. কাঠা varies by region, so it is editable.
  const sqft: Record<string, { label: string; size: number }> = {
    katha: { label: "কাঠা", size: kathaSqft },
    bigha: { label: "বিঘা (২০ কাঠা)", size: kathaSqft * 20 },
    decimal: { label: "শতাংশ", size: 435.6 },
    acre: { label: "একর", size: 43560 },
    sqft: { label: "বর্গফুট", size: 1 },
    sqyd: { label: "বর্গগজ", size: 9 },
    sqm: { label: "বর্গমিটার", size: 10.7639 },
  };
  const total = value * sqft[unit].size;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <NumberField id="land-value" label="পরিমাণ" value={value} onChange={setValue} />
        <SelectField id="land-unit" label="একক" value={unit} onChange={setUnit}
          options={Object.entries(sqft).map(([v, u]) => ({ value: v, label: u.label }))} />
        <NumberField id="land-katha" label="১ কাঠা = কত বর্গফুট" value={kathaSqft} onChange={(n) => setKathaSqft(n || 720)}
          hint="ঢাকা ও অধিকাংশ জায়গায় ৭২০। এলাকাভেদে ভিন্ন হতে পারে, দলিলের মাপ মিলিয়ে নিন।" />
      </div>
      <ResultPanel>
        {Object.entries(sqft).map(([k, u]) => (
          <ResultRow key={k} label={u.label} value={formatNumber.format(total / u.size)} big={k === unit} />
        ))}
      </ResultPanel>
    </div>
  );
}
