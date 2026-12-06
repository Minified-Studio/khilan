import { Section, SpecCard } from "@/components/ui/Section";

const factors = ["কাজের ধরন ও আয়তন", "ম্যাটেরিয়ালের মান", "দেয়ালের ভেতরের কাজ (ওয়্যারিং, প্লাম্বিং, ওয়াটারপ্রুফিং)", "কাজ শুরুর পর ডিজাইন বদল"];

export function PricingSection() {
  return (
    <Section id="pricing" title="দাম কীসের ওপর নির্ভর করে।" intro="প্রতিটি খরচের সঙ্গে এলাকা, তারিখ আর কী কী ধরা আছে, লেখা থাকে।">
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          {factors.map((f) => (
            <li key={f} className="flex gap-3 border-b border-ink/20 pb-4 text-lg">
              <span aria-hidden className="mt-2 h-3 w-3 shrink-0 bg-brick" />{f}
            </li>
          ))}
        </ul>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          <SpecCard title="বাথরুম ওয়াটারপ্রুফিং" rate="৳ [আপনার আসল রেট] / sq ft" area="[এলাকা]" date="[মাস, বছর]" includes="[কী কী অন্তর্ভুক্ত]" />
          <SpecCard title="ফলস সিলিং" rate="৳ [আপনার আসল রেট] / sq ft" area="[এলাকা]" date="[মাস, বছর]" includes="[কী কী অন্তর্ভুক্ত]" />
        </div>
      </div>
    </Section>
  );
}
