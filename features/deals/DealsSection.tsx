import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

// Only real, approved offers. No fake urgency or discounts.
const deals = [
  { t: "ফ্রি ১৫ মিনিটের আলাপ", d: "আপনার কাজের পরিধি নিয়ে কথা বলে পরবর্তী ধাপ জানানো হবে। কাজ না দিলেও কোনো বাধ্যবাধকতা নেই।", href: "/#booking" },
  { t: "ফ্রি প্রাথমিক খরচের হিসাব", d: "অনলাইন ক্যালকুলেটরে নিজের মাপ বসিয়ে প্রাথমিক হিসাব দেখুন। এটি নমুনা দরভিত্তিক, নিশ্চিত কোটেশন নয়।", href: "/estimator" },
];

export function DealsSection() {
  return (
    <Section id="deals" title="শুরু করার সহজ উপায়" intro="কোনো লুকানো শর্ত নেই। যা লেখা আছে, তা-ই।">
      <div className="grid gap-6 md:grid-cols-2">
        {deals.map((d) => (
          <article key={d.t} className="flex flex-col justify-between rounded-md border-2 border-ink p-7">
            <div>
              <h3 className="text-2xl font-bold">{d.t}</h3>
              <p className="mt-3 text-ink/75">{d.d}</p>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="font-label text-xs">সবসময় চালু</span>
              <Button href={d.href} variant="dark" className="!min-h-10 !px-4 !py-2 !text-base">শুরু করুন</Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
