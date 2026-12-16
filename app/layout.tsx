import type { Metadata } from "next";
import { Anek_Bangla, Hind_Siliguri, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/site";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], weight: ["700", "800"], variable: "--font-anek" });
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500"], variable: "--font-hind" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-plex" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "খিলান | বাড়ি ও ইন্টেরিয়র", template: "%s | খিলান" },
  description: "বানানোর আগে জানুন। বাড়ি তৈরি, রিনোভেশন ও ইন্টেরিয়রের সৎ তথ্য আর পরিষ্কার হিসাব।",
  alternates: { canonical: "/" },
  openGraph: { title: "খিলান | Khilan Studio", description: "বানানোর আগে জানুন।", locale: "bn_BD", type: "website", siteName: "Khilan Studio" },
  twitter: { card: "summary_large_image", title: "খিলান | Khilan Studio", description: "বানানোর আগে জানুন।" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Khilan Studio",
  alternateName: "খিলান",
  url: site.url,
  email: site.email,
  telephone: `+${site.phoneIntl}`,
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${anek.variable} ${hind.variable} ${plex.variable} ${grotesk.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-plaster">
          মূল অংশে যান
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
