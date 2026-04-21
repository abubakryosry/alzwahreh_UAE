import type { Metadata } from "next";
import CatalogClient from "./CatalogClient";

// ✅ Metadata
export const metadata: Metadata = {
  title: "Catalog | AL ZWAHREH Clothing Supplier UAE",
  description:
    "Browse our full catalog of premium clothing products in UAE. Wholesale fashion, apparel, and accessories for retailers and businesses.",
  keywords: [
    "clothing catalog UAE",
    "wholesale fashion Dubai",
    "AL ZWAHREH products",
    "apparel supplier UAE",
  ],
  openGraph: {
    title: "Product Catalog - AL ZWAHREH",
    description:
      "Explore our latest clothing collection and wholesale catalog in UAE.",
    url: "https://alzwahreh.com/catalog",
    siteName: "AL ZWAHREH",
    locale: "en_US",
    type: "website",
  },
};

const products = [
  // MEN (9)
  {
    id: 1,
    name: "Denim Jacket",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80",
    category: "Men",
  },
  {
    id: 2,
    name: "Classic T-Shirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "Men",
  },
  {
    id: 3,
    name: "Hoodie",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    category: "Men",
  },
  {
    id: 4,
    name: "Polo Shirt",
image: "https://images.unsplash.com/photo-1625910513394-ea511bed44ca?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Men",
  },
  {
    id: 5,
    name: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    category: "Men",
  },
  {
    id: 6,
    name: "Formal Shirt",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80",
    category: "Men",
  },
  {
    id: 7,
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Men",
  },
  {
    id: 8,
    name: "Cargo Pants",
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&q=80",
    category: "Men",
  },
  {
    id: 9,
    name: "Jackets",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Men",
  },

  // WOMEN (9)
  {
    id: 10,
    name: "Summer Dress",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
    category: "Women",
  },
  {
    id: 11,
    name: "Maxi Dress",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    category: "Women",
  },
  {
    id: 12,
    name: "Blouse",
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&q=80",
    category: "Women",
  },
  {
    id: 13,
    name: "Skirt",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Women",
  },
  {
    id: 14,
    name: "Abaya",
    image: "https://images.unsplash.com/photo-1772474500365-c2c520545f44?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Women",
  },
  {
    id: 15,
    name: "Heels",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
    category: "Women",
  },
  {
    id: 16,
    name: "Handbag",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    category: "Women",
  },
  {
    id: 17,
    name: "Cardigan",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
    category: "Women",
  },
  {
    id: 18,
    name: "Jumpsuit",
    image: "https://images.unsplash.com/photo-1768982596726-c01dd8a8af32?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Women",
  },

  // KIDS (9)
  {
    id: 19,
    name: "Kids T-Shirt",
    image: "https://images.unsplash.com/photo-1754639488181-7eae9f6c06e0?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 20,
    name: "Kids Hoodie",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&q=80",
    category: "Kids",
  },
  {
    id: 21,
    name: "Kids Jeans",
    image: "https://images.unsplash.com/photo-1713880453396-aa0493e308ec?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 22,
    name: "Kids Dress",
    image: "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 23,
    name: "Kids Shorts",
    image: "https://images.unsplash.com/photo-1604482858862-1db908a653e4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 24,
    name: "Kids Jacket",
    image: "https://images.unsplash.com/photo-1603923407783-40720d64d4b9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 25,
    name: "Kids Sneakers",
    image: "https://images.unsplash.com/photo-1678192568478-9488ee55def6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 26,
    name: "Kids Pajama",
    image: "https://images.unsplash.com/photo-1603883436429-19509bedae92?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Kids",
  },
  {
    id: 27,
    name: "Kids Sweater",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&q=80",
    category: "Kids",
  },
];

export default function CatalogPage() {
  return (
    <main>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Product Catalog",
            url: "https://alzwahreh.com/catalog",
            description:
              "Wholesale clothing catalog for AL ZWAHREH UAE supplier.",
          }),
        }}
      />

      <CatalogClient products={products} />
    </main>
  );
}