import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ GLOBAL SEO
export const metadata: Metadata = {
  metadataBase: new URL("https://alzwahreh.com"),

  title: {
    default: "ISSAM ALZWAHREH GOODS WHOLESALERS CO. L.L.C S.O.C | Clothing Supplier in UAE",
    template: "%s | AL ZWAHREH",
  },

  description:
    "AL ZWAHREH is a trusted clothing supplier in Dubai, UAE. We provide high-quality apparel for retailers and bulk buyers.",

  keywords: [
    "clothing supplier UAE",
    "Dubai wholesale clothing",
    "bulk apparel UAE",
    "apparel supplier Dubai",
  ],

  authors: [{ name: "AL ZWAHREH" }],

  openGraph: {
    title: "ISSAM ALZWAHREH Goods Wholesalers CO. L.L.C S.O.C | UAE",
    description:
      "Premium clothing supplier in UAE providing high-quality apparel for businesses and retailers.",
    url: "https://alzwahreh.com",
    siteName: "AL ZWAHREH",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/delivery.png", // حط صورة OG
        width: 1200,
        height: 630,
        alt: "AL ZWAHREH Clothing",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "AL ZWAHREH | Clothing Supplier UAE",
    description:
      "High-quality apparel supplier in Dubai for businesses and retailers.",
    images: ["/og.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* ✅ JSON-LD Global */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ClothingStore",
              name: "AL ZWAHREH",
              url: "https://alzwahreh.com",
              logo: "https://alzwahreh.com/logo.png",
              image: "https://alzwahreh.com/og.png",
              description:
                "Premium clothing supplier in UAE providing high-quality apparel for retailers and businesses.",
              telephone: "+971522131465",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Office 105-4, Riqaa Al Buteen Plaza Building",
                addressLocality: "Al Muraqqabat, Deira",
                addressRegion: "Dubai",
                addressCountry: "AE",
              },
              openingHours: "Mo-Fr 09:00-18:00",
              areaServed: "AE",
              sameAs: [
                // حط السوشيال هنا لو موجود
                // "https://instagram.com/..."
              ],
            }),
          }}
        />

        <Navbar />
        {children}
        <Footer />

      </body>
    </html>
  );
}
