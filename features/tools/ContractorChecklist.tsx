"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/format";

export function ContractorChecklist() {
  const t = useI18n().dict.tools.checklist;
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = t.groups.reduce((n, g) => n + g.items.length, 0);
  const count = Object.values(done).filter(Boolean).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="font-num text-xl font-bold">{fmt(t.done, { n: count, total })}</p>
        <button onClick={() => window.print()} className="min-h-11 rounded-md border-2 border-ink px-5 font-display font-bold hover:bg-ink hover:text-plaster">
          {t.print}
        </button>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {t.groups.map((g) => (
          <fieldset key={g.title}>
            <legend className="text-2xl font-bold">{g.title}</legend>
            <ul className="mt-3 space-y-1">
              {g.items.map((item) => (
                <li key={item}>
                  <label className="flex cursor-pointer items-start gap-3 border-b border-ink/15 py-3 text-lg">
                    <input type="checkbox" checked={!!done[item]} onChange={(e) => setDone({ ...done, [item]: e.target.checked })} className="mt-1.5 h-5 w-5 shrink-0 accent-brick" />
                    <span className={done[item] ? "text-ink/50 line-through" : ""}>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
