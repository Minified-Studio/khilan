import { Hero } from "@/components/layout/Hero";
import { Services } from "@/components/layout/Services";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { ToolsSection } from "@/features/tools/ToolsSection";
import { PricingSection } from "@/features/pricing/PricingSection";
import { DealsSection } from "@/features/deals/DealsSection";
import { Commitments } from "@/features/customers/Commitments";
import { BookingCta } from "@/features/bookings/BookingCta";
import { getLang, type LangParams } from "@/lib/i18n/params";

export default async function Home(props: LangParams) {
  const lang = await getLang(props);
  return (
    <>
      <Hero lang={lang} />
      <Services lang={lang} />
      <ProjectsSection lang={lang} />
      <ToolsSection lang={lang} />
      <PricingSection lang={lang} />
      <DealsSection lang={lang} />
      <Commitments lang={lang} />
      <BookingCta />
    </>
  );
}
