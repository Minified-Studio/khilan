import Image from "next/image";

export function ArchMark({ className = "h-8 w-8", keystone = "#c9402a" }) {
  const src = keystone === "#14171a" ? "/brand/khilan-mark-brick.svg" : "/brand/khilan-mark-dark.svg";

  return (
    <Image src={src} width={100} height={100} className={className} alt="" aria-hidden="true" />
  );
}

export function Logo({ tone = "light", alt = "Khilan Studio" }: { tone?: "light" | "dark"; alt?: string }) {
  const src = tone === "dark" ? "/brand/khilan-lockup-dark.svg" : "/brand/khilan-lockup-light.svg";

  return (
    <Image
      src={src}
      width={336}
      height={85}
      className="h-10 w-auto"
      alt={alt}
    />
  );
}
