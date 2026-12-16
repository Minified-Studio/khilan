"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <h1 className="text-5xl font-extrabold">কিছু একটা গোলমাল হয়েছে।</h1>
      <p className="mt-4 text-lg text-ink/75">অনুগ্রহ করে আবার চেষ্টা করুন।</p>
      <button onClick={reset} className="mt-8 min-h-12 rounded-md bg-brick px-6 font-display text-lg font-bold text-plaster hover:bg-brick-ink">
        আবার চেষ্টা করুন
      </button>
    </section>
  );
}
