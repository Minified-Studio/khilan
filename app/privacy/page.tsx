import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "গোপনীয়তা নীতি", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="text-4xl font-extrabold md:text-5xl">গোপনীয়তা নীতি</h1>
      <div className="mt-8 space-y-5 text-lg text-ink/85">
        <p>খিলান স্টুডিও আপনার তথ্যের গোপনীয়তাকে গুরুত্ব দেয়। এই ওয়েবসাইট কোনো তথ্য নিজের সার্ভারে জমা রাখে না।</p>
        <h2 className="pt-4 text-2xl font-bold">আমরা কী তথ্য নিই</h2>
        <p>যোগাযোগ ফর্মে আপনি যে নাম, ফোন নম্বর, এলাকা ও কাজের ধরন দেন, তা আপনার নিজের WhatsApp-এর মাধ্যমে আমাদের কাছে মেসেজ হিসেবে যায়। খরচের ক্যালকুলেটরের হিসাবও আপনি চাইলে একইভাবে পাঠাতে পারেন।</p>
        <h2 className="pt-4 text-2xl font-bold">তথ্য কীভাবে ব্যবহার হয়</h2>
        <p>শুধু আপনার অনুরোধের উত্তর দেওয়া ও কাজ নিয়ে আলোচনার জন্য। আপনার অনুমতি ছাড়া তৃতীয় পক্ষকে বিক্রি বা শেয়ার করা হয় না।</p>
        <h2 className="pt-4 text-2xl font-bold">তৃতীয় পক্ষের সেবা</h2>
        <p>WhatsApp, Facebook, Instagram, LinkedIn ও YouTube-এর লিংকে গেলে সেই সেবাগুলোর নিজস্ব গোপনীয়তা নীতি প্রযোজ্য হবে।</p>
        <h2 className="pt-4 text-2xl font-bold">যোগাযোগ</h2>
        <p>প্রশ্ন বা তথ্য মুছে ফেলার অনুরোধে লিখুন: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
