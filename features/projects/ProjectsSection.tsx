import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { BeforeAfter } from "./BeforeAfter";

// Illustrative content for launch. Replace with real, permission-approved projects as they complete.
const types = [
  { title: "ফ্ল্যাট রিনোভেশন", desc: "ভাঙা, ওয়্যারিং, প্লাম্বিং, টাইলস ও ফিনিশিং।", icon: "/icons/building-apartment-dark.svg" },
  { title: "বাড়ি নির্মাণ", desc: "ডিজাইন থেকে কাঠামো ও হস্তান্তর পর্যন্ত।", icon: "/icons/building-house-dark.svg" },
  { title: "ইন্টেরিয়র", desc: "ফার্নিচার, আলো ও সাজসজ্জার পরিকল্পনা।", icon: "/icons/interior-sofa-dark.svg" },
];

export function ProjectsSection() {
  return (
    <Section id="projects" title="যে ধরনের কাজ করি।" intro="খিলান নতুন যাত্রা শুরু করেছে। সম্পন্ন প্রজেক্টের ছবি গ্রাহকের অনুমতি নিয়ে এখানে যোগ হবে। এর মধ্যে আমাদের কাজের ধরন দেখুন।">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <BeforeAfter before="/samples/flat-before.svg" after="/samples/flat-after.svg" alt="২ বেডরুমের ফ্ল্যাটের নমুনা লেআউট" />
          <p className="mt-3 font-label text-xs text-ink/70">নমুনা লেআউট, সত্যিকারের প্রজেক্ট নয়। স্লাইডার টেনে খালি ফ্ল্যাট আর সাজানো লেআউট মেলান।</p>
        </div>
        <div className="grid gap-4">
          {types.map((t) => (
            <article key={t.title} className="blueprint flex items-center gap-5 rounded-md bg-slate p-5 text-plaster">
              <Image src={t.icon} width={64} height={64} alt="" aria-hidden="true" className="h-16 w-16 shrink-0" />
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-concrete">{t.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
