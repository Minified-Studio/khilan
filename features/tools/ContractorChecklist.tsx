"use client";

import { useState } from "react";

const groups = [
  { title: "কাজ শুরুর আগে", items: ["লিখিত চুক্তি আছে এবং কাজের পরিধি পরিষ্কার লেখা", "মোট খরচ, কিস্তির ধাপ ও পেমেন্টের তারিখ লেখা", "কাজ শেষের নির্দিষ্ট তারিখ ও দেরির নিয়ম লেখা", "কী কী ম্যাটেরিয়াল (ব্র্যান্ড ও মান সহ) ধরা আছে, লেখা"] },
  { title: "লুকানো খরচ", items: ["ওয়্যারিং, প্লাম্বিং ও ওয়াটারপ্রুফিং খরচ ধরা আছে কি না", "ভাঙাভাঙি ও ময়লা ফেলার খরচ কার", "লিফট, পানি ও বিদ্যুতের খরচ কে দেবে", "কাজ শুরুর পর ডিজাইন বদল হলে খরচ কীভাবে হিসাব হবে"] },
  { title: "কাজের মান", items: ["আগের কাজের ছবি বা সাইট দেখা হয়েছে", "পুরোনো গ্রাহকের সঙ্গে কথা বলা হয়েছে", "কাজের ধাপ শেষে পরিদর্শনের ব্যবস্থা আছে", "ওয়ারেন্টি বা কাজের পর ত্রুটি ঠিক করার শর্ত লেখা"] },
  { title: "নিরাপত্তা ও অনুমতি", items: ["ভবন মালিক সমিতি বা কর্তৃপক্ষের অনুমতি নেওয়া", "কাঠামোগত পরিবর্তন হলে ইঞ্জিনিয়ারের মতামত নেওয়া", "শ্রমিকের নিরাপত্তা ও দুর্ঘটনার দায় কার, পরিষ্কার"] },
];

export function ContractorChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const count = Object.values(done).filter(Boolean).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="font-num text-xl font-bold">{count} / {total} সম্পন্ন</p>
        <button onClick={() => window.print()} className="min-h-11 rounded-md border-2 border-ink px-5 font-display font-bold hover:bg-ink hover:text-plaster">
          প্রিন্ট করুন
        </button>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend className="text-2xl font-bold">{g.title}</legend>
            <ul className="mt-3 space-y-1">
              {g.items.map((item) => (
                <li key={item}>
                  <label className="flex cursor-pointer items-start gap-3 border-b border-ink/15 py-3 text-lg">
                    <input type="checkbox" checked={!!done[item]} onChange={(e) => setDone({ ...done, [item]: e.target.checked })} className="mt-1.5 h-5 w-5 shrink-0 accent-brick" />
                    <span className={done[item] ? "text-ink/50 line-through" : ""}>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
