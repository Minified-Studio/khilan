import { Hero } from "@/components/layout/Hero";
import { Services } from "@/components/layout/Services";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { EstimatorPreview } from "@/features/estimator/EstimatorPreview";
import { PricingSection } from "@/features/pricing/PricingSection";
import { DealsSection } from "@/features/deals/DealsSection";
import { Testimonials } from "@/features/customers/Testimonials";
import { BookingCta } from "@/features/bookings/BookingCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ProjectsSection />
      <EstimatorPreview />
      <PricingSection />
      <DealsSection />
      <Testimonials />
      <BookingCta />
    </>
  );
}
