import type { Metadata } from "next";
import { EstimatorCalculator } from "@/features/estimator/EstimatorCalculator";
import { BookingCta } from "@/features/bookings/BookingCta";

export const metadata: Metadata = {
  title: "খরচের হিসাব",
  description: "নির্মাণ, রিনোভেশন বা ইন্টেরিয়রের প্রাথমিক খরচ নিজেই হিসাব করুন।",
  alternates: { canonical: "/estimator" },
};

export default function EstimatorPage() {
  return (
    <>
      <EstimatorCalculator />
      <BookingCta />
    </>
  );
}
