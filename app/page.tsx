import { Hero } from "@/components/layout/Hero";
import { Services } from "@/components/layout/Services";
import { ToolsSection } from "@/features/tools/ToolsSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { PricingSection } from "@/features/pricing/PricingSection";
import { DealsSection } from "@/features/deals/DealsSection";
import { Commitments } from "@/features/customers/Commitments";
import { BookingCta } from "@/features/bookings/BookingCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ProjectsSection />
      <ToolsSection />
      <PricingSection />
      <DealsSection />
      <Commitments />
      <BookingCta />
    </>
  );
}
