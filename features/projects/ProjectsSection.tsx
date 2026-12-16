import { Section } from "@/components/ui/Section";

// Sample placeholders for launch. Replace with real, permission-approved projects as they complete.
const projects = [
  { title: "ফ্ল্যাট রিনোভেশন", type: "রিনোভেশন", note: "নমুনা · আগে-পরে ছবি শীঘ্রই" },
  { title: "বাড়ি নির্মাণ", type: "কাঠামো ও ফিনিশিং", note: "নমুনা · প্রজেক্টের ছবি শীঘ্রই" },
  { title: "ইন্টেরিয়র", type: "ভেতরের সাজসজ্জা", note: "নমুনা · প্রজেক্টের ছবি শীঘ্রই" },
];

export function ProjectsSection() {
  return (
    <Section id="projects" title="যে ধরনের কাজ করি।" intro="খিলান নতুন যাত্রা শুরু করেছে। সম্পন্ন প্রজেক্টের ছবি গ্রাহকের অনুমতি নিয়ে এখানে যোগ হবে। নিচেরগুলো কাজের ধরনের নমুনা।">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title}>
            <div className="blueprint relative flex aspect-[4/5] items-end rounded-md bg-slate p-4">
              <span className="font-label text-xs text-concrete">{p.note}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
            <p className="text-ink/70">{p.type}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
