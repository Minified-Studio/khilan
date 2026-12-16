import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { PaintCalculator } from "@/features/tools/PaintCalculator";

export const metadata: Metadata = {
  title: "রঙের পরিমাণ ক্যালকুলেটর",
  description: "ঘরের মাপ থেকে কত লিটার রঙ লাগবে, দরজা-জানালা বাদ দিয়ে হিসাব করুন।",
  alternates: { canonical: "/tools/paint-calculator" },
};

export default function Page() {
  return (
    <ToolLayout title="রঙের পরিমাণ ক্যালকুলেটর" intro="ঘরের মাপ থেকে কত লিটার রঙ লাগবে, দরজা-জানালা বাদ দিয়ে হিসাব করুন।" note="কভারেজ রঙের ব্র্যান্ড ও দেয়ালের অবস্থার ওপর নির্ভর করে। ক্যানের গায়ের তথ্য অনুযায়ী ঘর বদলে নিন।">
      <PaintCalculator />
    </ToolLayout>
  );
}
