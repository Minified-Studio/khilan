import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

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
        <div className="rounded-md border-2 border-ink p-7">
          <h3 className="text-2xl font-bold">নির্দিষ্ট রেট কীভাবে পাবেন</h3>
          <p className="mt-3 text-lg text-ink/80">
            বাথরুম ওয়াটারপ্রুফিং, ফলস সিলিং বা পুরো বাড়ির রেট কাজের ধরন আর সাইটের অবস্থার ওপর নির্ভর করে। আপনার তথ্য নিয়ে লিখিত কোটেশন দেওয়া হয়, যেখানে এলাকা, তারিখ আর অন্তর্ভুক্ত কাজ লেখা থাকে।
          </p>
          <Button href="/#booking" className="mt-6">কোটেশন চাই</Button>
        </div>
      </div>
    </Section>
  );
}
