"use client";

import { useState } from "react";
import { NumberField, ResultRow, formatNumber } from "./fields";
import { ResultPanel } from "./ToolLayout";
import { useI18n } from "@/lib/i18n/client";

const money = (n: number) => `৳ ${formatNumber.format(Math.round(n))}`;

export function EmiCalculator() {
  const { dict } = useI18n();
  const t = dict.tools.emi;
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
        <NumberField id="emi-amount" label={t.amount} value={amount} onChange={setAmount} />
        <NumberField id="emi-rate" label={t.rate} value={rate} onChange={setRate} hint={t.rateHint} />
        <NumberField id="emi-years" label={t.years} value={years} onChange={setYears} />
      </div>
      <ResultPanel>
        <ResultRow label={t.monthly} value={money(emi)} big />
        <ResultRow label={t.count} value={`${months}`} />
        <ResultRow label={t.interest} value={money(total - amount)} />
        <ResultRow label={t.total} value={money(total)} />
      </ResultPanel>
    </div>
  );
}
