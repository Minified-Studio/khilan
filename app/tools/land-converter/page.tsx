import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { LandConverter } from "@/features/tools/LandConverter";

export const metadata: Metadata = {
  title: "জমির মাপ রূপান্তর",
  description: "কাঠা, শতাংশ, বিঘা, একর, বর্গফুট ও বর্গমিটার, যেকোনো একক থেকে অন্য এককে।",
  alternates: { canonical: "/tools/land-converter" },
};

export default function Page() {
  return (
    <ToolLayout title="জমির মাপ রূপান্তর" intro="কাঠা, শতাংশ, বিঘা, একর, বর্গফুট ও বর্গমিটার, যেকোনো একক থেকে অন্য এককে।" note="কাঠা ও বিঘার মান এলাকাভেদে ভিন্ন হয়। জমি কেনাবেচার আগে দলিল ও সার্ভেয়ারের মাপ মিলিয়ে নিন।">
      <LandConverter />
    </ToolLayout>
  );
}
