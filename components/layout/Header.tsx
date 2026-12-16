import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const nav = [
  { href: "/#services", label: "সেবা" },
  { href: "/#projects", label: "প্রজেক্ট" },
  { href: "/tools", label: "ফ্রি টুলস" },
  { href: "/estimator", label: "খরচের হিসাব" },
  { href: "/#pricing", label: "মূল্য" },
  { href: "/#deals", label: "অফার" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-plaster/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" aria-label="খিলান হোম"><Logo /></Link>
        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="font-medium hover:text-brick-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button href="/#booking" variant="dark" className="!min-h-10 !px-4 !py-2 !text-base">ফ্রি আলাপ</Button>
          <details className="group relative md:hidden">
            <summary aria-label="মেনু" className="flex min-h-10 min-w-10 cursor-pointer list-none items-center justify-center rounded-md border-2 border-ink font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
              মেনু
            </summary>
            <nav aria-label="মোবাইল মেনু" className="absolute right-0 top-12 w-56 rounded-md border-2 border-ink bg-plaster p-2 shadow-lg">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-md px-3 py-3 font-medium hover:bg-ink hover:text-plaster">{n.label}</Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
