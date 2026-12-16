"use client";

import { useState } from "react";
import { NumberField, ResultRow, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";

const money = (n: number) => `৳ ${formatNumber.format(Math.round(n))}`;

export function EmiCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(15);

  const months = Math.round(years * 12);
  const r = rate / 12 / 100;
  const emi = months <= 0 ? 0 : r === 0 ? amount / months : (amount * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const total = emi * months;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <NumberField id="emi-amount" label="লোনের পরিমাণ (৳)" value={amount} onChange={setAmount} />
        <NumberField id="emi-rate" label="বার্ষিক সুদের হার (%)" value={rate} onChange={setRate} hint="ব্যাংকের বর্তমান হার জেনে নিন। হার বদলাতে পারে।" />
        <NumberField id="emi-years" label="মেয়াদ (বছর)" value={years} onChange={setYears} />
      </div>
      <ResultPanel>
        <ResultRow label="মাসিক কিস্তি" value={money(emi)} big />
        <ResultRow label="মোট কিস্তির সংখ্যা" value={`${months} টি`} />
        <ResultRow label="মোট সুদ" value={money(total - amount)} />
        <ResultRow label="মোট পরিশোধ" value={money(total)} />
      </ResultPanel>
    </div>
  );
}
