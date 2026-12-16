import { Section } from "@/components/ui/Section";
import { BookingCta } from "@/features/bookings/BookingCta";

/** Shared page frame for every free tool: title, the tool itself, an honesty note, then the contact CTA. */
export function ToolLayout({ title, intro, note, children }: {
  title: string; intro: string; note: string; children: React.ReactNode;
}) {
  return (
    <>
      <Section title={title} intro={intro}>
        {children}
        <p className="mt-8 max-w-2xl border-l-4 border-sand pl-4 text-ink/80">{note}</p>
      </Section>
      <BookingCta />
    </>
  );
}

export function ResultPanel({ children }: { children: React.ReactNode }) {
  return <dl className="rounded-md bg-ink p-6 text-plaster">{children}</dl>;
}
