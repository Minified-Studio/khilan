import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const nav = [
  { href: "#services", label: "সেবা" },
  { href: "#projects", label: "প্রজেক্ট" },
  { href: "/estimator", label: "খরচের হিসাব" },
  { href: "#pricing", label: "মূল্য" },
  { href: "#deals", label: "অফার" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-plaster/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" aria-label="খিলান হোম"><Logo /></Link>
        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="font-medium hover:text-brick-ink">{n.label}</a>
          ))}
        </nav>
        <Button href="#booking" variant="dark" className="!min-h-10 !px-4 !py-2 !text-base">ফ্রি আলাপ</Button>
      </div>
    </header>
  );
}
