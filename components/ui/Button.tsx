import Link from "next/link";

const styles = {
  primary: "bg-brick text-plaster hover:bg-brick-ink",
  dark: "bg-ink text-plaster hover:bg-slate",
  ghost: "border-2 border-ink text-ink hover:bg-ink hover:text-plaster",
} as const;

export function Button({ href, children, variant = "primary", className = "" }: {
  href: string; children: React.ReactNode; variant?: keyof typeof styles; className?: string;
}) {
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-display text-lg font-bold transition-colors ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
