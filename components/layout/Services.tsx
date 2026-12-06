import { Section } from "@/components/ui/Section";

const services = [
  { t: "বাড়ি নির্মাণ", d: "প্ল্যান থেকে হ্যান্ডওভার পর্যন্ত। আগে হিসাব, পরে ঢালাই।" },
  { t: "রিনোভেশন", d: "পুরোনো দেয়ালের ভেতরে কী আছে, খোলার আগেই ধরে রাখা বাজেট।" },
  { t: "ইন্টেরিয়র", d: "যে সাজ টেকে। ওয়াটারপ্রুফিং আর ওয়্যারিং আগে, ফার্নিচার পরে।" },
  { t: "এক্সটেরিয়র ও ফ্যাসাড", d: "বর্ষা সামলানো বাইরের দেয়াল, বারান্দা আর গেট।" },
];

export function Services() {
  return (
    <Section id="services" title="তিন ধরনের কাজ, এক নিয়ম: আগে হিসাব।" intro="ভেতর, বাইরে আর কাঠামো। খিলান যেমন দরজাও, ফ্যাসাডও, ভারবাহীও।">
      <ul className="grid gap-px overflow-hidden rounded-md border-2 border-ink bg-ink sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.t} className="bg-plaster p-8">
            <h3 className="text-2xl font-bold">{s.t}</h3>
            <p className="mt-3 max-w-sm text-ink/75">{s.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
