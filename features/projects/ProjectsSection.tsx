import { Section } from "@/components/ui/Section";
import { Stamp } from "@/components/ui/Stamp";

// Replace with real, permission-approved projects.
const projects = [
  { title: "[প্রজেক্টের নাম]", type: "ফ্ল্যাট রিনোভেশন", area: "[এলাকা]", note: "[আগে-পরে ছবি]" },
  { title: "[প্রজেক্টের নাম]", type: "বাড়ি নির্মাণ", area: "[এলাকা]", note: "[প্রজেক্টের ছবি]" },
  { title: "[প্রজেক্টের নাম]", type: "ইন্টেরিয়র", area: "[এলাকা]", note: "[প্রজেক্টের ছবি]" },
];

export function ProjectsSection() {
  return (
    <Section id="projects" title="সাইট থেকে সরাসরি।" intro="অনুমতি নিয়ে দেখানো সত্যিকারের কাজ। কোনো বানানো গল্প নেই।">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <article key={i} className="group">
            {/* Swap for next/image */}
            <div className="blueprint relative flex aspect-[4/5] items-end rounded-md bg-slate p-4">
              <span className="font-label text-xs text-concrete">{p.note}</span>
              {i === 0 && <Stamp verdict="ঠিক" className="absolute right-4 top-4 bg-slate !text-patina-light !border-patina-light" />}
            </div>
            <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
            <p className="text-ink/70">{p.type} · {p.area}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
