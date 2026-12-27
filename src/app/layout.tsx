import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE } from "@/lib/site";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ["إكسسوارات موبايل", "كيبلات شحن", "شواحن", "سماعات", "بغداد", "العراق", "جملة", SITE.name],
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    images: [{ url: "/products/035.webp", width: 1536, height: 2048, alt: SITE.name }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE.name,
    description: SITE.description,
    telephone: SITE.phoneTel,
    url: SITE.url,
    address: { "@type": "PostalAddress", addressLocality: "بغداد", addressCountry: "IQ" },
    sameAs: [SITE.facebook],
  };
  return (
    <html lang="ar" dir="rtl" className={tajawal.className}>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
