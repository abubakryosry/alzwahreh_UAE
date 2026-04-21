import type { Metadata } from "next";
import AboutClient from "./AboutClient";

// ✅ Metadata
export const metadata: Metadata = {
  title: "About AL ZWAHREH | Clothing Supplier in UAE",
  description:
    "Learn about AL ZWAHREH, a trusted clothing supplier in Dubai, UAE. We provide high-quality apparel for retailers and bulk buyers.",
  keywords: [
    "about al zwahreh",
    "clothing supplier UAE",
    "Dubai wholesale clothing",
    "apparel supplier Dubai",
  ],
  openGraph: {
    title: "About AL ZWAHREH",
    description:
      "Discover our mission, experience, and why businesses trust AL ZWAHREH for clothing supply in UAE.",
    url: "https://alzwahreh.com/about",
    siteName: "AL ZWAHREH",
    locale: "en_US",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      {/* ✅ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AL ZWAHREH",
            url: "https://alzwahreh.com",
            logo: "https://alzwahreh.com/logo.png",
            description:
              "Premium clothing supplier in UAE providing high-quality apparel for retailers and businesses.",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Dubai",
              addressCountry: "AE",
            },
            areaServed: "AE",
            sameAs: [
              // حط هنا لو عندك سوشيال
              // "https://instagram.com/..."
            ],
          }),
        }}
      />

      {/* 👇 UI */}
      <AboutClient />
    </main>
  );
}