import { ArchMark } from "@/components/ui/Logo";

export function BookingCta() {
  return (
    <section id="booking" className="bg-brick py-20 text-plaster md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <ArchMark className="h-14 w-12" color="#14171a" keystone="#14171a" />
          <h2 className="mt-6 text-4xl font-extrabold md:text-5xl">কাজ শুরুর আগে ১৫ মিনিট কথা বলুন।</h2>
          <p className="mt-4 max-w-md text-lg">ফ্রি। কাজ না দিলেও আপনি পরিষ্কার পরবর্তী ধাপ পাবেন।</p>
        </div>
        {/* Design only: wire up to your booking action later */}
        <div className="space-y-4 rounded-md bg-plaster p-6 text-ink">
          {[
            ["name", "আপনার নাম", "text"],
            ["phone", "ফোন / WhatsApp", "tel"],
            ["area", "এলাকা", "text"],
          ].map(([id, label, type]) => (
            <div key={id}>
              <label htmlFor={id} className="font-medium">{label}</label>
              <input id={id} type={type} className="mt-1 block min-h-11 w-full rounded-md border-2 border-ink bg-white px-3" />
            </div>
          ))}
          <div>
            <label htmlFor="work" className="font-medium">কাজের ধরন</label>
            <select id="work" className="mt-1 block min-h-11 w-full rounded-md border-2 border-ink bg-white px-3">
              <option>রিনোভেশন</option><option>ইন্টেরিয়র</option><option>বাড়ি নির্মাণ</option>
            </select>
          </div>
          <button type="button" className="min-h-12 w-full rounded-md bg-ink font-display text-lg font-bold text-plaster hover:bg-slate">
            আলাপের সময় চাই
          </button>
        </div>
      </div>
    </section>
  );
}
