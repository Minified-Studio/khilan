import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { ToolsGrid } from "@/features/tools/ToolsGrid";
import { BookingCta } from "@/features/bookings/BookingCta";

export const metadata: Metadata = {
  title: "ফ্রি টুলস",
  description: "বাড়ি বানানো ও রিনোভেশনের জন্য বিনামূল্যের ক্যালকুলেটর ও চেকলিস্ট। কোনো রেজিস্ট্রেশন লাগে না।",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      <Section title="ফ্রি টুলস" intro="বাড়ি বানানো বা রিনোভেশনের আগে যা হিসাব করা দরকার, সবই বিনামূল্যে। রেজিস্ট্রেশন লাগে না।">
        <ToolsGrid />
      </Section>
      <BookingCta />
    </>
  );
}
