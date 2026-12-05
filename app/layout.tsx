import "@fontsource-variable/sora";
import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Providers from "@/components/Providers";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CursorGlow } from "@/components/ui";
import { services, site } from "@/lib/site";

const title = "GEMSHINE | Cyber Security, IT & Business Solutions in Sivakasi";
const description = "GEMSHINE provides IT support, cyber security audits, web development, digital marketing, ISO certification assistance and policy documentation from Sivakasi, Tamil Nadu.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | GEMSHINE" },
  description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", url: "./", siteName: "GEMSHINE", title, description, locale: "en_IN", images: [{ url: "/og.png", width: 1200, height: 630, alt: "GEMSHINE – Integrated IT & Business Solutions" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#020817" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, alternateName: site.legalLine, slogan: site.tagline, description,
  url: site.url, logo: `${site.url}/logo.png`, image: `${site.url}/og.png`, telephone: "+918946045544", email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: "IN" },
  sameAs: Object.values(site.social).filter(Boolean),
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })) },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{`.reveal{opacity:1!important;transform:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only z-[70] bg-cyber px-4 py-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <CursorGlow />
        </Providers>
      </body>
    </html>
  );
}
