import { EstimatorCalculator } from "@/features/estimator/EstimatorCalculator";
import { BookingCta } from "@/features/bookings/BookingCta";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  const lang = await getLang(props);
  const t = getDictionary(lang).estimator;
  return pageMetadata(lang, "/estimator", t.metaTitle, t.metaDesc);
}

export default async function EstimatorPage(props: LangParams) {
  await getLang(props);
  return (
    <>
      <EstimatorCalculator />
      <BookingCta />
    </>
  );
}
