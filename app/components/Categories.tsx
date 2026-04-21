"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

const categories = [
  { title: "Men", image: "/1.webp" },
  { title: "Women", image: "/2.webp" },
  { title: "Kids", image: "/3.webp" },
];

export default function Categories() {
  const router = useRouter();

  return (
    <>
      <section className="bg-white px-6 py-20 relative overflow-hidden">

        {/* Title */}
        <div className="max-w-7xl mx-auto mb-12 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#E43D12]">
            Our Categories
          </h2>
          <p className="text-gray-500 mt-2">
            Explore our wide range of clothing collections
          </p>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => router.push("/catalog")}
              className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
            >

              {/* Image */}
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <h3 className="text-xl font-semibold">
                  {cat.title}
                </h3>

                <span className="opacity-0 group-hover:opacity-100 transition text-sm">
                  View →
                </span>
              </div>

            </motion.div>
          ))}

        </div>
      </section>

      <section className="bg-[#E43D12] px-6 py-16">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { number: "8+", label: "Years Experience" },
            { number: "500+", label: "Clients" },
            { number: "1000+", label: "Products" },
            { number: "24/7", label: "Support" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition"
            >
              <h3 className="text-3xl font-bold text-[#E43D12]">
                {item.number}
              </h3>
              <p className="text-gray-500 mt-2">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}