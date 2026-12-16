"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { whatsappLink } from "@/lib/site";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/format";
import {
  defaultItems,
  defaultLaborRates,
  projectTypeIds,
  type EstimateItem,
  type ProjectType,
} from "@/features/estimator/estimate-data";

const formatNumber = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });
const formatMoney = (amount: number) => `৳ ${formatNumber.format(amount)}`;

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
  const { dict } = useI18n();
  const t = dict.estimator;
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
  const projectLabel = t.projectTypes[type];
  const sqft = t.units.sqft;

  const itemName = (item: EstimateItem) => item.name ?? (t.items[type] as Record<string, string>)[item.id] ?? item.id;
  const itemUnit = (item: EstimateItem) => item.unit ?? t.units[item.unitKey];

  const estimate = useMemo(() => {
    const lines = items.filter((item) => item.selected).map((item) => {
      const quantity = estimateArea * item.quantityPerSqFt;
      return {
        id: item.id,
        name: item.name ?? (t.items[type] as Record<string, string>)[item.id] ?? item.id,
        unit: item.unit ?? t.units[item.unitKey],
        unitPrice: item.unitPrice,
        quantity,
        amount: quantity * item.unitPrice,
      };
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
  }, [contingency, estimateArea, items, laborRates, type, t]);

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
          name: t.newItemName,
          unit: t.units.unit,
          unitKey: "unit",
          quantityPerSqFt: 1,
          unitPrice: 0,
          selected: true,
        },
      ],
    }));
  }

  function getRequestLink(request: "site-design" | "quotation") {
    const requestLabel = request === "site-design" ? t.msg.siteDesign : t.msg.quotation;
    const projectDetails = type === "construction"
      ? fmt(t.msg.landDetails, { land: formatNumber.format(landArea), floors, floor: formatNumber.format(floorArea) })
      : fmt(t.msg.areaDetails, { area: formatNumber.format(estimateArea) });
    const materialList = estimate.lines
      .map((line) => `${line.name}: ${formatNumber.format(line.quantity)} ${line.unit}`)
      .join(", ");
    const message = [
      dict.common.greeting,
      requestLabel,
      fmt(t.msg.project, { name: projectLabel }),
      projectDetails,
      fmt(t.msg.estimate, { total: formatMoney(estimate.total) }),
      fmt(t.msg.materials, { list: materialList || t.msg.none }),
      t.msg.closing,
    ].join("\n");

    return whatsappLink(message);
  }

  return (
    <Section id="estimator" tone="dark" title={t.title} intro={t.intro}>
      <div className="estimate-print-only">
        <header className="mb-6 border-b-2 border-ink pb-4">
          <Image
            src="/brand/khilan-lockup-light.svg"
            width={336}
            height={85}
            className="mb-4 h-10 w-auto"
            alt={dict.common.brand}
          />
          <p className="text-sm font-bold">{t.print.brandLine}</p>
          <h1 className="mt-2 text-3xl font-extrabold">{t.print.heading}</h1>
          <p className="mt-2">{projectLabel} · {t.print.totalArea}: {formatNumber.format(estimateArea)} {sqft}</p>
        </header>
        <dl className="mb-6 grid grid-cols-2 gap-3">
          {type === "construction" ? (
            <>
              <div><dt className="font-bold">{t.print.landArea}</dt><dd>{formatNumber.format(landArea)} {sqft}</dd></div>
              <div><dt className="font-bold">{t.print.floors}</dt><dd>{floors}</dd></div>
              <div><dt className="font-bold">{t.print.coverage}</dt><dd>{coverage}%</dd></div>
              <div><dt className="font-bold">{t.print.floorArea}</dt><dd>{formatNumber.format(floorArea)} {sqft}</dd></div>
            </>
          ) : (
            <div><dt className="font-bold">{t.print.workArea}</dt><dd>{formatNumber.format(estimateArea)} {sqft}</dd></div>
          )}
        </dl>
        <table className="estimate-print-table">
          <thead>
            <tr><th>{t.print.thItem}</th><th>{t.print.thQty}</th><th>{t.print.thRate}</th><th>{t.print.thTotal}</th></tr>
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
            <tr><th colSpan={3}>{t.selectedMaterials}</th><td>{formatMoney(estimate.materialTotal)}</td></tr>
            <tr><th colSpan={3}>{t.labor}</th><td>{formatMoney(estimate.laborTotal)}</td></tr>
            <tr><th colSpan={3}>{fmt(t.contingency, { n: contingency })}</th><td>{formatMoney(estimate.contingencyTotal)}</td></tr>
            <tr className="estimate-print-total"><th colSpan={3}>{t.total}</th><td>{formatMoney(estimate.total)}</td></tr>
          </tfoot>
        </table>
        <p className="mt-6 text-sm">{t.print.footnote}</p>
        <p className="mt-4 text-sm">{t.print.contact} +880 1324-557691</p>
      </div>

      <div className="estimate-interactive blueprint rounded-md border-2 border-concrete/40 p-5 md:p-8">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.7fr)]">
          <div className="space-y-8">
            <fieldset>
              <legend className="font-bold">{t.workType}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {projectTypeIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setType(id)}
                    aria-pressed={type === id}
                    className={`min-h-11 rounded-md border-2 px-4 font-medium ${type === id ? "border-plaster bg-plaster text-ink" : "border-concrete text-plaster hover:border-plaster"}`}
                  >
                    {t.projectTypes[id]}
                  </button>
                ))}
              </div>
            </fieldset>

            {type === "construction" ? (
              <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
                <h3 className="text-xl font-bold">{t.landFloors}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <NumberField id="land-area" label={t.landArea} value={landArea} min={100} max={100000} step={50} onChange={setLandArea} />
                  <NumberField id="floors" label={t.floors} value={floors} min={1} max={20} onChange={setFloors} />
                  <NumberField id="coverage" label={t.coverage} value={coverage} min={10} max={100} onChange={setCoverage} />
                  <div className="rounded-md bg-ink/50 p-3 text-sm">
                    <p className="text-concrete">{t.builtUp}</p>
                    <p className="mt-1 font-num text-xl font-bold text-sand">
                      {formatNumber.format(estimateArea)} {sqft}
                    </p>
                    <p className="text-concrete">{fmt(t.perFloorTimes, { area: formatNumber.format(floorArea), floors })}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
                <h3 className="text-xl font-bold">{t.workVolume}</h3>
                <div className="mt-4 max-w-sm">
                  <NumberField id="project-area" label={t.workArea} value={projectArea} min={1} max={100000} step={50} onChange={setProjectArea} />
                </div>
              </div>
            )}

            <div className="rounded-md border border-concrete/50 bg-slate/80 p-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">{t.materialsTitle}</h3>
                  <p className="mt-1 text-sm text-concrete">{t.materialsHint}</p>
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="min-h-10 rounded-md border border-plaster px-3 text-sm font-bold hover:bg-plaster hover:text-ink"
                >
                  {t.addItem}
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
                        aria-label={fmt(t.includeAria, { name: itemName(item) })}
                      />
                      {t.include}
                    </label>
                    <label className="block text-xs text-concrete">
                      {t.itemName}
                      <input
                        value={itemName(item)}
                        onChange={(event) => updateItem(item.id, { name: event.currentTarget.value })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <label className="block text-xs text-concrete">
                      {t.perSqft}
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
                      {fmt(t.unitLabel, { unit: itemUnit(item) })}
                      <input
                        value={itemUnit(item)}
                        onChange={(event) => updateItem(item.id, { unit: event.currentTarget.value })}
                        className="mt-1 min-h-10 w-full rounded-md border border-concrete bg-plaster px-2 text-sm text-ink"
                      />
                    </label>
                    <label className="block text-xs text-concrete">
                      {t.priceLabel}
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
                      {fmt(t.quantity, { q: formatNumber.format(estimateArea * item.quantityPerSqFt), unit: itemUnit(item) })}
                      <span className="mx-2 text-concrete">·</span>
                      {fmt(t.cost, { c: formatMoney(estimateArea * item.quantityPerSqFt * item.unitPrice) })}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                id="labor-rate"
                label={t.laborInput}
                value={laborRates[type]}
                min={0}
                step={10}
                onChange={(value) => setLaborRates((current) => ({ ...current, [type]: value }))}
              />
              <NumberField
                id="contingency"
                label={t.contingencyInput}
                value={contingency}
                min={0}
                max={100}
                onChange={setContingency}
              />
            </div>
          </div>

          <aside className="h-fit rounded-md bg-slate p-6 xl:sticky xl:top-28">
            <p className="font-label text-xs text-concrete">{t.demoRates}</p>
            <h3 className="mt-2 text-2xl font-bold">{t.summaryTitle}</h3>
            <p className="mt-2 text-sm text-concrete">
              {projectLabel} · {formatNumber.format(estimateArea)} {sqft}
            </p>
            <div className="mt-6 space-y-3 border-y border-concrete/40 py-4 text-sm">
              <div className="flex justify-between gap-3"><span>{t.selectedMaterials}</span><span>{formatMoney(estimate.materialTotal)}</span></div>
              <div className="flex justify-between gap-3"><span>{t.labor}</span><span>{formatMoney(estimate.laborTotal)}</span></div>
              <div className="flex justify-between gap-3"><span>{fmt(t.contingency, { n: contingency })}</span><span>{formatMoney(estimate.contingencyTotal)}</span></div>
              <div className="flex justify-between gap-3 border-t border-concrete/40 pt-3 font-bold"><span>{t.total}</span><span className="font-num text-sand">{formatMoney(estimate.total)}</span></div>
            </div>

            <h4 className="mt-5 font-bold">{t.qtyByMaterial}</h4>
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
              <p className="mt-2 text-sm text-concrete">{t.selectOne}</p>
            )}
            <p className="mt-6 text-xs leading-relaxed text-concrete">{t.disclaimer}</p>
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-12 w-full rounded-md border-2 border-plaster px-4 py-2 font-display text-lg font-bold text-plaster hover:bg-plaster hover:text-ink"
              >
                {t.savePdf}
              </button>
              <a
                href={getRequestLink("site-design")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-md bg-plaster px-4 py-2 text-center font-display text-lg font-bold text-ink hover:bg-white"
              >
                {t.siteDesign}
              </a>
              <a
                href={getRequestLink("quotation")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-md bg-brick px-4 py-2 text-center font-display text-lg font-bold text-plaster hover:bg-brick-ink"
              >
                {t.quotation}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}
