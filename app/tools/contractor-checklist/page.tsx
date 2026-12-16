import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { ContractorChecklist } from "@/features/tools/ContractorChecklist";

export const metadata: Metadata = {
  title: "ঠিকাদার নেওয়ার আগের চেকলিস্ট",
  description: "চুক্তি সই করার আগে এই প্রশ্নগুলোর উত্তর জেনে নিন। প্রিন্ট করে সঙ্গে রাখা যায়।",
  alternates: { canonical: "/tools/contractor-checklist" },
};

export default function Page() {
  return (
    <ToolLayout title="ঠিকাদার নেওয়ার আগের চেকলিস্ট" intro="চুক্তি সই করার আগে এই প্রশ্নগুলোর উত্তর জেনে নিন। প্রিন্ট করে সঙ্গে রাখা যায়।" note="এটি সাধারণ নির্দেশিকা, আইনি পরামর্শ নয়। বড় কাজের চুক্তি সই করার আগে একজন আইনজীবীকে দেখিয়ে নিন।">
      <ContractorChecklist />
    </ToolLayout>
  );
}
