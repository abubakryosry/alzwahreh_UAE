import type { Metadata } from "next";
import ContactClient from "./ContactClient";

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: "Contact AL ZWAHREH | Clothing Supplier UAE",
  description:
    "Contact AL ZWAHREH, a trusted clothing supplier in Dubai, UAE. Reach us for bulk orders, inquiries, and partnerships.",
  keywords: [
    "clothing supplier UAE",
    "Dubai wholesale clothing",
    "bulk apparel UAE",
    "AL ZWAHREH contact",
  ],
  openGraph: {
    title: "Contact AL ZWAHREH",
    description: "Reach out for clothing supply and bulk orders in UAE.",
    url: "https://alzwahreh.com/contact",
    siteName: "AL ZWAHREH",
    locale: "en_US",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main>

      {/* ✅ JSON-LD (Server) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AL ZWAHREH",
            url: "https://alzwahreh.com",
            logo: "https://alzwahreh.com/logo.png",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+971522131465",
              contactType: "customer service",
              areaServed: "AE",
              availableLanguage: ["English", "Arabic"],
            },
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Office 105-4, Riqaa Al Buteen Plaza Building",
              addressLocality: "Al Muraqqabat, Deira",
              addressRegion: "Dubai",
              addressCountry: "AE",
            },
            openingHours: "Mo-Fr 09:00-18:00",
          }),
        }}
      />

      {/* 👇 Client Component */}
      <ContactClient />
    </main>
  );
}