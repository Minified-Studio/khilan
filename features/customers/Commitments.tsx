import { Section } from "@/components/ui/Section";

// Khilan is newly launched: show working principles instead of customer quotes.
// Replace with real, written-permission testimonials once projects are delivered.
const items = [
  { t: "আগে হিসাব, তারপর কাজ", d: "কাজ শুরুর আগে কী কী ধরা আছে আর কী নেই, লিখিতভাবে জানানো হয়।" },
  { t: "দেয়ালের ভেতরের কথাও", d: "ওয়্যারিং, প্লাম্বিং আর ওয়াটারপ্রুফিংয়ের খরচ আলাদা করে দেখানো হয়, শেষে চমক নয়।" },
  { t: "ডিজাইন বদলের নিয়ম আগেই", d: "কাজ শুরুর পর বদল হলে খরচ কীভাবে বদলায়, আগেই পরিষ্কার করা হয়।" },
];

export function Commitments() {
  return (
    <Section title="আমাদের কাজের নিয়ম">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((c) => (
          <div key={c.t} className="border-l-4 border-brick pl-5">
            <h3 className="text-xl font-bold">{c.t}</h3>
            <p className="mt-2 text-lg text-ink/80">{c.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
