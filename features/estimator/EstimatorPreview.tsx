import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const included = ["বাড়ি নির্মাণের ফ্লোর ও জমির মাপ", "রিনোভেশন ও ইন্টেরিয়রের কাজের এরিয়া", "উপকরণ, একক দর ও শ্রমিকের খরচ নিজের মতো বদলানো"];

export function EstimatorPreview() {
  return (
    <Section id="estimator" tone="dark" title="খরচের হিসাব নিজেই মিলিয়ে নিন।" intro="নির্মাণ, রিনোভেশন বা ইন্টেরিয়র—নিজের মাপ ও দর বসিয়ে একটি প্রাথমিক হিসাব দেখুন।">
      <div className="blueprint flex flex-col gap-8 rounded-md border-2 border-concrete/40 p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <ul className="space-y-3">
          {included.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2 h-3 w-3 shrink-0 bg-brick" />
              <span>{item}</span>
            </li>
          ))}
          <li className="pt-2 text-sm text-concrete">ডেমো দর দেখানো হবে—আপনার এলাকার আসল দর নিজে বসান।</li>
        </ul>
        <Button href="/estimator" className="shrink-0">ক্যালকুলেটর খুলুন</Button>
      </div>
    </Section>
  );
}
