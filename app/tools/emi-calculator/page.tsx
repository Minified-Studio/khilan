import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { EmiCalculator } from "@/features/tools/EmiCalculator";

export const metadata: Metadata = {
  title: "হোম লোন কিস্তি (EMI)",
  description: "লোনের পরিমাণ, সুদের হার ও মেয়াদ দিয়ে মাসিক কিস্তি হিসাব করুন।",
  alternates: { canonical: "/tools/emi-calculator" },
};

export default function Page() {
  return (
    <ToolLayout title="হোম লোন কিস্তি (EMI)" intro="লোনের পরিমাণ, সুদের হার ও মেয়াদ দিয়ে মাসিক কিস্তি হিসাব করুন।" note="এটি সাধারণ হ্রাসমান স্থিতি পদ্ধতির হিসাব। ব্যাংকের প্রসেসিং ফি, বিমা ও হার পরিবর্তনের কারণে আসল কিস্তি ভিন্ন হতে পারে।">
      <EmiCalculator />
    </ToolLayout>
  );
}
