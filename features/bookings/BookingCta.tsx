"use client";

import { useState } from "react";
import { ArchMark } from "@/components/ui/Logo";
import { whatsappLink } from "@/lib/site";

const workTypes = ["রিনোভেশন", "ইন্টেরিয়র", "বাড়ি নির্মাণ"];
const field = "mt-1 block min-h-11 w-full rounded-md border-2 border-ink bg-white px-3";

export function BookingCta() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const work = String(data.get("work") ?? "");
    if (!name || !phone) {
      setError("নাম আর ফোন নম্বর দিন।");
      return;
    }
    setError("");
    const message = [
      "আসসালামু আলাইকুম, খিলান। আমি ১৫ মিনিটের ফ্রি আলাপ চাই।",
      `নাম: ${name}`,
      `ফোন: ${phone}`,
      area && `এলাকা: ${area}`,
      `কাজের ধরন: ${work}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="booking" className="bg-brick py-20 text-plaster md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <ArchMark className="h-14 w-12" keystone="#14171a" />
          <h2 className="mt-6 text-4xl font-extrabold md:text-5xl">কাজ শুরুর আগে ১৫ মিনিট কথা বলুন।</h2>
          <p className="mt-4 max-w-md text-lg">ফ্রি। কাজ না দিলেও আপনি পরিষ্কার পরবর্তী ধাপ পাবেন।</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 rounded-md bg-plaster p-6 text-ink">
          <div>
            <label htmlFor="name" className="font-medium">আপনার নাম</label>
            <input id="name" name="name" type="text" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="phone" className="font-medium">ফোন / WhatsApp</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
          </div>
          <div>
            <label htmlFor="area" className="font-medium">এলাকা</label>
            <input id="area" name="area" type="text" className={field} />
          </div>
          <div>
            <label htmlFor="work" className="font-medium">কাজের ধরন</label>
            <select id="work" name="work" className={field}>
              {workTypes.map((w) => <option key={w}>{w}</option>)}
            </select>
          </div>
          {error && <p role="alert" className="font-medium text-brick-ink">{error}</p>}
          <button type="submit" className="min-h-12 w-full rounded-md bg-ink font-display text-lg font-bold text-plaster hover:bg-slate">
            WhatsApp-এ আলাপের সময় চাই
          </button>
          <p className="text-sm text-ink/70">বোতামে চাপলে WhatsApp খুলবে। আপনার তথ্য শুধু যোগাযোগের জন্য ব্যবহার হবে। <a href="/privacy" className="underline">গোপনীয়তা নীতি</a></p>
        </form>
      </div>
    </section>
  );
}
