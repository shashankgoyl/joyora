import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Decorative Lights & Festive Décor`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: `${site.name} — Décor that makes the evening glow`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1c1020",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sameAs = [site.instagram, site.meeshoStoreUrl].filter(Boolean);
  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": absoluteUrl("/#org"),
              name: site.name,
              url: site.url,
              logo: absoluteUrl("/brand/icon-512.png"),
              description: site.description,
              foundingDate: site.founded,
              address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
              ...(site.email ? { email: site.email } : {}),
              ...(site.phone ? { telephone: site.phone } : {}),
              ...(site.mapUrl ? { hasMap: site.mapUrl } : {}),
              ...(site.gstin ? { taxID: site.gstin } : {}),
              ...(sameAs.length ? { sameAs } : {}),
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": absoluteUrl("/#website"),
              name: site.name,
              url: site.url,
              publisher: { "@id": absoluteUrl("/#org") },
            },
          ]}
        />
      </body>
    </html>
  );
}
