import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ToolsGrid } from "./ToolsGrid";

export function ToolsSection() {
  return (
    <Section id="tools" title="বিনামূল্যের টুলস।" intro="রেজিস্ট্রেশন ছাড়াই ব্যবহার করুন। কাজ না দিলেও এগুলো আপনার।">
      <ToolsGrid />
      <Button href="/tools" variant="ghost" className="mt-8">সব টুলস দেখুন</Button>
    </Section>
  );
}
