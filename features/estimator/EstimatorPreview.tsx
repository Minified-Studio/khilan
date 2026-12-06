"use client";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

// Design-only: no real pricing logic. Replace once Khilan approves rules.
const types = ["রিনোভেশন", "ইন্টেরিয়র", "বাড়ি নির্মাণ"];

export function EstimatorPreview() {
  const [type, setType] = useState(types[0]);
  const [area, setArea] = useState(1000);

  return (
    <Section id="estimator" tone="dark" title="নিজেই একটা মোটামুটি হিসাব করে নিন।" intro="এটা আনুমানিক। নিশ্চিত কোটেশনের জন্য সাইট ভিজিট লাগবে।">
      <div className="blueprint grid gap-8 rounded-md border-2 border-concrete/40 p-6 md:grid-cols-2 md:p-10">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend className="font-bold">কাজের ধরন</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {types.map((t) => (
                <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
                  className={`min-h-11 rounded-md border-2 px-4 font-medium ${type === t ? "border-plaster bg-plaster text-ink" : "border-concrete text-plaster"}`}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="area" className="font-bold">আয়তন: <span className="font-num">{area}</span> বর্গফুট</label>
            <input id="area" type="range" min={300} max={5000} step={50} value={area}
              onChange={(e) => setArea(+e.target.value)} className="mt-3 w-full accent-brick" />
          </div>
        </form>

        <div className="flex flex-col justify-between rounded-md bg-slate p-6">
          <div>
            <p className="font-label text-xs text-concrete">আনুমানিক পরিসর · {type}</p>
            <p className="mt-2 font-num text-4xl font-bold text-sand">৳ [সর্বনিম্ন] – ৳ [সর্বোচ্চ]</p>
            <p className="mt-3 text-sm text-concrete">এলাকা: [এলাকা] · তারিখ: [মাস, বছর] · অন্তর্ভুক্ত: [কী কী]</p>
          </div>
          <Button href="#booking" className="mt-8">নিশ্চিত কোটেশন চাই</Button>
        </div>
      </div>
    </Section>
  );
}
