import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

// Only real, approved offers. No fake urgency or discounts.
const deals = [
  { t: "[অফারের নাম]", d: "[অফারের বিবরণ ও শর্ত]", until: "[মেয়াদ]" },
  { t: "[অফারের নাম]", d: "[অফারের বিবরণ ও শর্ত]", until: "[মেয়াদ]" },
];

export function DealsSection() {
  return (
    <Section id="deals" title="চলমান অফার" intro="শর্ত আর মেয়াদ সবসময় পরিষ্কার লেখা থাকে।">
      <div className="grid gap-6 md:grid-cols-2">
        {deals.map((d, i) => (
          <article key={i} className="flex flex-col justify-between rounded-md border-2 border-ink p-7">
            <div>
              <h3 className="text-2xl font-bold">{d.t}</h3>
              <p className="mt-3 text-ink/75">{d.d}</p>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="font-label text-xs">মেয়াদ: {d.until}</span>
              <Button href="#booking" variant="dark" className="!min-h-10 !px-4 !py-2 !text-base">অফারটি নিন</Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
