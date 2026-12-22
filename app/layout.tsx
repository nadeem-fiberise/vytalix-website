import type { Metadata } from "next";
import { Nunito_Sans, Public_Sans } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import DemoDialog from "@/components/DemoDialog";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { company } from "@/lib/content";
import "./globals.css";

// Stands in for Avenir on devices that do not have it (Windows, Android).
// Not preloaded, so Apple devices never download it.
const nunitoSans = Nunito_Sans({
  variable: "--font-avenir-alt",
  subsets: ["latin"],
  preload: false,
});

// Only for the large "Vytalix" word on the first homepage slide.
const publicSans = Public_Sans({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vytalix.in"),
  title: {
    default: "Vytalix Medical | ICU ventilators and critical-care devices",
    template: "%s | Vytalix Medical",
  },
  description:
    "Vytalix Medical designs ICU ventilators, surgical suction, and DVT prevention systems in Noida for hospitals across India.",
  openGraph: {
    title: "Vytalix Medical",
    description:
      "Turbine ICU ventilators and precision surgical suction, engineered in Noida for adult, paediatric, and neonatal care.",
    url: "https://vytalix.in",
    siteName: "Vytalix Medical",
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: company.name,
  alternateName: [company.legal, company.alsoKnown],
  url: "https://vytalix.in",
  email: company.email,
  telephone: company.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address[0],
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201304",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunitoSans.variable} ${publicSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-ink">
        <Header />
        <main className="overflow-x-clip">{children}</main>
        <Footer />
        <CookieBanner />
        <DemoDialog />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
