import type { Metadata } from "next";
import { ToolLayout } from "@/features/tools/ToolLayout";
import { FloorPlannerLoader } from "@/features/floorplan/FloorPlannerLoader";

export const metadata: Metadata = {
  title: "ফ্লোর প্ল্যান স্কেচ টুল",
  description: "ফ্ল্যাটের মাপ আর ঘরের সংখ্যা দিন, নিয়মভিত্তিক ফ্লোর প্ল্যান তৈরি হবে। তারপর টেনে সাজান, PNG নামান বা প্রিন্ট করুন।",
  alternates: { canonical: "/tools/floor-plan" },
};

export default function Page() {
  return (
    <ToolLayout
      title="ফ্লোর প্ল্যান স্কেচ টুল"
      intro="ফ্ল্যাটের মাপ আর ঘরের সংখ্যা দিন, প্ল্যান তৈরি হয়ে যাবে। তারপর নিজের মতো টেনে সাজান। কোনো AI নয়, নির্দিষ্ট নিয়মে তৈরি।"
      note="এটি ধারণা বোঝানোর স্কেচ, স্থাপত্য বা কাঠামোগত নকশা নয়। বাড়ি বানানো বা ভাঙার আগে লাইসেন্সপ্রাপ্ত স্থপতি ও প্রকৌশলীর নকশা এবং কর্তৃপক্ষের অনুমোদন নিন। আপনার প্ল্যান শুধু এই ব্রাউজারেই সংরক্ষিত থাকে।"
    >
      <FloorPlannerLoader />
    </ToolLayout>
  );
}
