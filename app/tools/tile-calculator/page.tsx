import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { TileCalculator } from "@/features/tools/TileCalculator";

export const metadata: Metadata = {
  title: "টাইলস ক্যালকুলেটর",
  description: "ঘরের মাপ আর টাইলসের সাইজ দিন, কয়টি টাইলস আর কয় কার্টন লাগবে দেখুন।",
  alternates: { canonical: "/tools/tile-calculator" },
};

export default function Page() {
  return (
    <ToolLayout title="টাইলস ক্যালকুলেটর" intro="ঘরের মাপ আর টাইলসের সাইজ দিন, কয়টি টাইলস আর কয় কার্টন লাগবে দেখুন।" note="এটি সাধারণ আয়তক্ষেত্রাকার মেঝের হিসাব। ডিজাইন প্যাটার্ন, বর্ডার বা অনিয়মিত ঘরে বেশি লাগতে পারে।">
      <TileCalculator />
    </ToolLayout>
  );
}
