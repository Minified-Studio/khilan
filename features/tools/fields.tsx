"use client";

import { useState } from "react";

export const formatNumber = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });

const inputClass = "mt-1 block min-h-11 w-full rounded-md border-2 border-ink bg-white px-3";

/** Number input that keeps the typed text, so clearing the box doesn't snap back to 0. */
export function NumberField({ id, label, value, onChange, step = "any", hint }: {
  id: string; label: string; value: number; onChange: (n: number) => void; step?: string; hint?: string;
}) {
  const [text, setText] = useState(String(value));
  return (
    <label htmlFor={id} className="block font-medium">
      {label}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        step={step}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const n = Number(e.target.value);
          onChange(Number.isFinite(n) && n >= 0 ? n : 0);
        }}
        className={inputClass}
      />
      {hint && <span className="mt-1 block text-sm font-normal text-ink/70">{hint}</span>}
    </label>
  );
}

export function SelectField({ id, label, value, onChange, options }: {
  id: string; label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <label htmlFor={id} className="block font-medium">
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function ResultRow({ label, value, big = false }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-concrete/30 py-3 last:border-0">
      <dt className="text-concrete">{label}</dt>
      <dd className={`font-num font-bold ${big ? "text-3xl text-plaster" : "text-xl"}`}>{value}</dd>
    </div>
  );
}
