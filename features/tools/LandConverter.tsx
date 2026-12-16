"use client";

import { useState } from "react";
import { NumberField, ResultRow, SelectField, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";
import { useI18n } from "@/lib/i18n/client";

export function LandConverter() {
  const t = useI18n().dict.tools.land;
  const [value, setValue] = useState(5);
  const [unit, setUnit] = useState("katha");
  const [kathaSqft, setKathaSqft] = useState(720);

  // Square feet per unit. Katha varies by region, so it is editable.
  const size: Record<keyof typeof t.units, number> = {
    katha: kathaSqft,
    bigha: kathaSqft * 20,
    decimal: 435.6,
    acre: 43560,
    sqft: 1,
    sqyd: 9,
    sqm: 10.7639,
  };
  const keys = Object.keys(size) as (keyof typeof size)[];
  const total = value * size[unit as keyof typeof size];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <NumberField id="land-value" label={t.amount} value={value} onChange={setValue} />
        <SelectField id="land-unit" label={t.unit} value={unit} onChange={setUnit}
          options={keys.map((k) => ({ value: k, label: t.units[k] }))} />
        <NumberField id="land-katha" label={t.kathaLabel} value={kathaSqft} onChange={(n) => setKathaSqft(n || 720)} hint={t.kathaHint} />
      </div>
      <ResultPanel>
        {keys.map((k) => (
          <ResultRow key={k} label={t.units[k]} value={formatNumber.format(total / size[k])} big={k === unit} />
        ))}
      </ResultPanel>
    </div>
  );
}
