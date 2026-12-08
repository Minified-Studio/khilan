"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import {
  defaultItems,
  defaultLaborRates,
  projectTypes,
  type EstimateItem,
  type ProjectType,
} from "@/features/estimator/estimate-data";

const formatNumber = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });
const formatMoney = (amount: number) => `৳ ${formatNumber.format(amount)}`;
const whatsappNumber = "8801324557691";

function NumberField({
  id,
  label,
  value,
  min = 0,
  max,
  step = 1,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label htmlFor={id} className="block text-sm font-medium">
      {label}
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => {
          const nextValue = Math.max(min, Number(event.currentTarget.value) || 0);
          onChange(max === undefined ? nextValue : Math.min(max, nextValue));
        }}
        className="mt-1 min-h-11 w-full rounded-md border border-concrete bg-plaster px-3 text-ink"
      />
    </label>
  );
}

export function EstimatorCalculator() {
  const [type, setType] = useState<ProjectType>("construction");
  const [landArea, setLandArea] = useState(1800);
  const [floors, setFloors] = useState(2);
  const [coverage, setCoverage] = useState(65);
  const [projectArea, setProjectArea] = useState(1000);
  const [laborRates, setLaborRates] = useState(defaultLaborRates);
  const [contingency, setContingency] = useState(10);
  const [itemsByType, setItemsByType] = useState(defaultItems);

  const items = itemsByType[type];
  const floorArea = Math.round((landArea * coverage) / 100);
  const estimateArea = type === "construction" ? floorArea * floors : projectArea;
  const projectLabel = projectTypes.find((project) => project.id === type)?.label ?? "";

  const estimate = useMemo(() => {
    const lines = items.filter((item) => item.selected).map((item) => {
      const quantity = estimateArea * item.quantityPerSqFt;
      return { ...item, quantity, amount: quantity * item.unitPrice };
    });
    const materialTotal = lines.reduce((total, item) => total + item.amount, 0);
    const laborTotal = estimateArea * laborRates[type];
    const baseTotal = materialTotal + laborTotal;
    const contingencyTotal = baseTotal * (contingency / 100);

    return {
      lines,
      materialTotal,
      laborTotal,
      contingencyTotal,
      total: baseTotal + contingencyTotal,
    };
  }, [contingency, estimateArea, items, laborRates, type]);

  function updateItem(id: string, changes: Partial<EstimateItem>) {
    setItemsByType((current) => ({
      ...current,
      [type]: current[type].map((item) => item.id === id ? { ...item, ...changes } : item),
    }));
  }

  function addItem() {
    setItemsByType((current) => ({
      ...current,
      [type]: [
        ...current[type],
        {
          id: `custom-${Date.now()}`,
          name: "নতুন খরচ",
          unit: "একক",
          quantityPerSqFt: 1,
          unitPrice: 0,
          selected: true,
        },
      ],
    }));
  }

  function getRequestLink(request: "site-design" | "quotation") {
    const requestLabel = request === "site-design" ? "সাইট ডিজাইন নিয়ে কথা বলতে চাই" : "এই প্রজেক্টের কোটেশন চাই";
    const projectDetails = type === "construction"
      ? `জমি ${formatNumber.format(landArea)} বর্গফুট, ${floors} ফ্লোর, প্রতি ফ্লোরে ${formatNumber.format(floorArea)} বর্গফুট`
      : `কাজের এরিয়া ${formatNumber.format(estimateArea)} বর্গফুট`;
    const materialList = estimate.lines
      .map((line) => `${line.name}: ${formatNumber.format(line.quantity)} ${line.unit}`)
      .join(", ");
    const message = [
      "আসসালামু আলাইকুম, খিলান।",
      requestLabel,
      `প্রজেক্ট: ${projectLabel}`,
      projectDetails,
      `আমার তৈরি প্রাথমিক হিসাব: ${formatMoney(estimate.total)}`,
      `উপকরণ: ${materialList || "এখনো কোনো উপকরণ নির্বাচন করা হয়নি"}`,
      "এটি নমুনা দরভিত্তিক হিসাব। অনুগ্রহ করে পরবর্তী ধাপ জানাবেন।",
    ].join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  return (
    <Section
      id="estimator"
      tone="dark"
      title="প্রজেক্টের খরচ নিজেই হিসাব করুন।"
      intro="কাজের ধরন, মাপ, উপকরণ ও দর বদলান—পরিমাণ আর মোট খরচ সঙ্গে সঙ্গে আপডেট হবে।"
    >
      <div className="estimate-print-only">
        <header className="mb-6 border-b-2 border-ink pb-4">
          <Image
            src="/brand/khilan-lockup-light.svg"
            width={336}
            height={85}
            className="mb-4 h-10 w-auto"
            alt="খিলান স্টুডিও"
          />
          <p className="text-sm font-bold">খিলান · প্রাথমিক প্রজেক্ট হিসাব</p>
          <h1 className="mt-2 text-3xl font-extrabold">আপনার প্রজেক্টের আনুমানিক খরচ</h1>
          <p className="mt-2">{projectLabel} · মোট হিসাবের এরিয়া: {formatNumber.format(estimateArea)} বর্গফুট</p>
        </header>
        <dl className="mb-6 grid grid-cols-2 gap-3">
          {type === "construction" ? (
            <>
              <div><dt className="font-bold">জমির আয়তন</dt><dd>{formatNumber.format(landArea)} বর্গফুট</dd></div>
              <div><dt className="font-bold">ফ্লোর সংখ্যা</dt><dd>{floors}</dd></div>
              <div><dt className="font-bold">প্রতি ফ্লোরে জমি ব্যবহার</dt><dd>{coverage}%</dd></div>
              <div><dt className="font-bold">প্রতি ফ্লোরের এরিয়া</dt><dd>{formatNumber.format(floorArea)} বর্গফুট</dd></div>
            </>
          ) : (
            <div><dt className="font-bold">কাজের এরিয়া</dt><dd>{formatNumber.format(estimateArea)} বর্গফুট</dd></div>
          )}
        </dl>
        <table className="estimate-print-table">
          <thead>
            <tr><th>উপকরণ / কাজ</th><th>পরিমাণ</th><th>একক দর</th><th>মোট</th></tr>
          </thead>
          <tbody>
            {estimate.lines.map((line) => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>{formatNumber.format(line.quantity)} {line.unit}</td>
                <td>{formatMoney(line.unitPrice)} / {line.unit}</td>
                <td>{formatMoney(line.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th colSpan={3}>নির্বাচিত উপকরণ</th><td>{formatMoney(estimate.materialTotal)}</td></tr>
            <tr><th colSpan={3}>শ্রমিক / কাজের মজুরি</th><td>{formatMoney(estimate.laborTotal)}</td></tr>
            <tr><th colSpan={3}>অপ্রত্যাশিত খরচ ({contingency}%)</th><td>{formatMoney(estimate.contingencyTotal)}</td></tr>
            <tr className="estimate-print-total"><th colSpan={3}>মোট আনুমানিক খরচ</th><td>{formatMoney(estimate.total)}</td></tr>
          </tfoot>
        </table>
        <p className="mt-6 text-sm">
          এই হিসাব নমুনা উপকরণ-হার ও ব্যবহারকারীর দেওয়া দরের ভিত্তিতে তৈরি; এটি নিশ্চিত কোটেশন বা প্রকৌশলগত BOQ নয়।
          নকশা, সাইট, মাটি, মান, অপচয় ও এলাকার বাজারদরের কারণে প্রকৃত খরচ বদলাতে পারে।
          কাজ শুরুর আগে প্রকৌশলী ও সরবরাহকারীর সঙ্গে পরিমাণ ও দর যাচাই করুন।
        </p>
        <p className="mt-4 text-sm">সাইট ডিজাইন বা নিশ্চিত কোটেশনের জন্য WhatsApp: +880 1324-557691</p>
      </div>

      <div className="estimate-interactive blueprint rounded-md border-2 border-concrete/40 p-5 md:p-8">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.7fr)]">
          <div className="space-y-8">
            <fieldset>
              <legend className="font-bold">কাজের ধরন</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {projectTypes.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setType(project.id)}
                    aria-pressed={type === project.id}
                    className={`min-h-11 rounded-md border-2 px-4 font-medium ${type === project.id ? "border-plaster bg-plaster text-ink" : "border-concrete text-plaster hover:border-plaster"}`}
                  >
                    {project.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {type === "construction" ? (
              <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
                <h3 className="text-xl font-bold">জমি ও ফ্লোর</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <NumberField id="land-area" label="জমির আয়তন (বর্গফুট)" value={landArea} min={100} max={100000} step={50} onChange={setLandArea} />
                  <NumberField id="floors" label="মোট ফ্লোর" value={floors} min={1} max={20} onChange={setFloors} />
                  <NumberField id="coverage" label="প্রতি ফ্লোরে জমি ব্যবহারের হার (%)" value={coverage} min={10} max={100} onChange={setCoverage} />
                  <div className="rounded-md bg-ink/50 p-3 text-sm">
                    <p className="text-concrete">হিসাবের বিল্ট-আপ এরিয়া</p>
                    <p className="mt-1 font-num text-xl font-bold text-sand">
                      {formatNumber.format(estimateArea)} বর্গফুট
                    </p>
                    <p className="text-concrete">{formatNumber.format(floorArea)} বর্গফুট × {floors} ফ্লোর</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
                <h3 className="text-xl font-bold">কাজের আয়তন</h3>
                <div className="mt-4 max-w-sm">
                  <NumberField id="project-area" label="কাজের এরিয়া (বর্গফুট)" value={projectArea} min={1} max={100000} step={50} onChange={setProjectArea} />
                </div>
              </div>
            )}

            <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">উপকরণ ও কাজের খরচ</h3>
                  <p className="mt-1 text-sm text-concrete">চেক করে অন্তর্ভুক্ত করুন; পরিমাণের হার ও একক দর নিজের মতো বদলান।</p>
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="min-h-10 rounded-md border border-plaster px-3 text-sm font-bold hover:bg-plaster hover:text-ink"
                >
                  + খরচ যোগ করুন
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {items.map((item) => (
                  <div key={item.id} className={`grid gap-3 rounded-md border p-3 sm:grid-cols-[auto_minmax(8rem,1fr)_minmax(5rem,0.7fr)_minmax(6rem,0.8fr)_minmax(7rem,0.9fr)] sm:items-end ${item.selected ? "border-concrete/60" : "border-concrete/25 opacity-70"}`}>
                    <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={(event) => updateItem(item.id, { selected: event.currentTarget.checked })}
                        className="h-5 w-5 accent-brick"
                        aria-label={`${item.name} অন্তর্ভুক্ত করুন`}
                      />
                      অন্তর্ভুক্ত
                    </label>
                    <label className="block text-xs text-concrete">
                      উপকরণ / কাজ
                      <input
                        value={item.name}
                        onChange={(event) => updateItem(item.id, { name: event.currentTarget.value })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <label className="block text-xs text-concrete">
                      প্রতি বর্গফুটে পরিমাণ
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={item.quantityPerSqFt}
                        onChange={(event) => updateItem(item.id, { quantityPerSqFt: Math.max(0, Number(event.currentTarget.value) || 0) })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <label className="block text-xs text-concrete">
                      একক ({item.unit})
                      <input
                        value={item.unit}
                        onChange={(event) => updateItem(item.id, { unit: event.currentTarget.value })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <label className="block text-xs text-concrete">
                      দর (৳ / একক)
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(event) => updateItem(item.id, { unitPrice: Math.max(0, Number(event.currentTarget.value) || 0) })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <p className="text-sm sm:col-span-5 sm:text-right">
                      পরিমাণ: {formatNumber.format(estimateArea * item.quantityPerSqFt)} {item.unit}
                      <span className="mx-2 text-concrete">·</span>
                      খরচ: {formatMoney(estimateArea * item.quantityPerSqFt * item.unitPrice)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                id="labor-rate"
                label="শ্রমিক / কাজের মজুরি (৳ / বর্গফুট)"
                value={laborRates[type]}
                min={0}
                step={10}
                onChange={(value) => setLaborRates((current) => ({ ...current, [type]: value }))}
              />
              <NumberField
                id="contingency"
                label="অপ্রত্যাশিত খরচ (%)"
                value={contingency}
                min={0}
                max={100}
                onChange={setContingency}
              />
            </div>
          </div>

          <aside className="h-fit rounded-md bg-slate p-6 xl:sticky xl:top-28">
            <p className="font-label text-xs text-concrete">ডেমো দর · নিজের দর দিয়ে বদলান</p>
            <h3 className="mt-2 text-2xl font-bold">আনুমানিক হিসাব</h3>
            <p className="mt-2 text-sm text-concrete">
              {projectLabel} · {formatNumber.format(estimateArea)} বর্গফুট
            </p>
            <div className="mt-6 space-y-3 border-y border-concrete/40 py-4 text-sm">
              <div className="flex justify-between gap-3"><span>নির্বাচিত উপকরণ</span><span>{formatMoney(estimate.materialTotal)}</span></div>
              <div className="flex justify-between gap-3"><span>শ্রমিক / কাজের মজুরি</span><span>{formatMoney(estimate.laborTotal)}</span></div>
              <div className="flex justify-between gap-3"><span>অপ্রত্যাশিত খরচ ({contingency}%)</span><span>{formatMoney(estimate.contingencyTotal)}</span></div>
              <div className="flex justify-between gap-3 border-t border-concrete/40 pt-3 font-bold"><span>মোট আনুমানিক খরচ</span><span className="font-num text-sand">{formatMoney(estimate.total)}</span></div>
            </div>

            <h4 className="mt-5 font-bold">উপকরণভিত্তিক পরিমাণ</h4>
            {estimate.lines.length > 0 ? (
              <dl className="mt-2 space-y-2 text-sm">
                {estimate.lines.map((line) => (
                  <div key={line.id} className="flex justify-between gap-3">
                    <dt className="text-concrete">{line.name}</dt>
                    <dd className="text-right">{formatNumber.format(line.quantity)} {line.unit}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-sm text-concrete">হিসাবের জন্য অন্তত একটি উপকরণ বা কাজ নির্বাচন করুন।</p>
            )}
            <p className="mt-6 text-xs leading-relaxed text-concrete">
              এগুলো কেবল নমুনা দর ও প্রাথমিক পরিমাণের হার—নির্মাণের নকশা, মাটি, সাইট, অপচয়, মান ও এলাকার বাজারদর অনুযায়ী প্রকৃত হিসাব বদলাবে। কাজ শুরুর আগে প্রকৌশলী ও সরবরাহকারীর সঙ্গে যাচাই করুন।
            </p>
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-12 w-full rounded-md border-2 border-plaster px-4 py-2 font-display text-lg font-bold text-plaster hover:bg-plaster hover:text-ink"
              >
                ফ্রি PDF হিসেবে সেভ করুন
              </button>
              <a
                href={getRequestLink("site-design")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-md bg-plaster px-4 py-2 text-center font-display text-lg font-bold text-ink hover:bg-white"
              >
                সাইট ডিজাইন নিয়ে কথা বলুন
              </a>
              <a
                href={getRequestLink("quotation")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-md bg-brick px-4 py-2 text-center font-display text-lg font-bold text-plaster hover:bg-brick-ink"
              >
                কোটেশন চান
              </a>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}
