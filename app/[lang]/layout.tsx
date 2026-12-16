import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anek_Bangla, Hind_Siliguri, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/site";
import { hasLocale, href, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { I18nProvider } from "@/lib/i18n/client";
import { pageMetadata } from "@/lib/i18n/metadata";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], weight: ["700", "800"], variable: "--font-anek" });
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500"], variable: "--font-hind" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-plex" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-grotesk" });

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const base = pageMetadata(lang, "", dict.meta.title, dict.meta.description);
  return {
    ...base,
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s | ${dict.meta.titleSuffix}` },
    openGraph: { ...base.openGraph, title: dict.meta.ogTitle, description: dict.meta.ogDescription },
    twitter: { card: "summary_large_image", title: dict.meta.ogTitle, description: dict.meta.ogDescription },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Khilan Studio",
    alternateName: "খিলান",
    url: `${site.url}${href(lang)}`,
    email: site.email,
    telephone: `+${site.phoneIntl}`,
    sameAs: Object.values(site.social),
  };

  return (
    <html lang={lang} className={`${anek.variable} ${hind.variable} ${plex.variable} ${grotesk.variable}`}>
      <body>
        <I18nProvider lang={lang} dict={dict}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-plaster">
            {dict.common.skip}
          </a>
          <Header lang={lang} />
          <main id="main">{children}</main>
          <Footer lang={lang} />
          <WhatsAppButton lang={lang} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        </I18nProvider>
      </body>
    </html>
  );
}
