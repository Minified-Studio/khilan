import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";
import { ArchMark } from "@/components/ui/Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <h1 className="text-5xl font-extrabold md:text-7xl">
            বানানোর আগে
            <br />
            <span className="text-brick">জানুন।</span>
          </h1>
          <p className="mt-6 max-w-lg text-xl text-ink/80">
            বাড়ি বানানো, রিনোভেশন আর ইন্টেরিয়রের সৎ তথ্য, পরিষ্কার হিসাব। কারণ আমরা নিজেরাই বানাই।
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/estimator">খরচের হিসাব দেখুন</Button>
            <Button href="/#booking" variant="ghost">ফ্রি ১৫ মিনিটের আলাপ</Button>
          </div>
          <p className="mt-5 font-label text-xs text-ink/60">খিলান | বাড়ি ও ইন্টেরিয়র</p>
        </div>

        {/* Blueprint panel: the arch + one Verdict Stamp */}
        <div className="blueprint relative flex aspect-square items-center justify-center rounded-md bg-ink">
          <ArchMark className="h-2/3 w-2/3 text-plaster" />
          <Stamp verdict="ভুল" animate className="absolute right-6 top-6 bg-ink !text-brick-light !border-brick-light" />
        </div>
      </div>
    </section>
  );
}
