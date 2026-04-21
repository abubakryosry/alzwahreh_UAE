"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutClient() {
  return (
    <div className="bg-white">

      {/* 🔥 HERO */}
      <section className="bg-[#EBE9E1] px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-bold text-[#E43D12]"
        >
          About Us
        </motion.h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Learn more about who we are and what we do.
        </p>
      </section>

      {/* 🧠 ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4 text-[#E43D12]">
            AL ZWAHREH
          </h2>

          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a premium clothing supplier based in the UAE, providing
            high-quality apparel for retailers, businesses, and bulk buyers.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our mission is to deliver reliable products, competitive pricing,
            and long-term partnerships with our clients.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative w-full h-75 sm:h-100 rounded-2xl overflow-hidden shadow-lg"
        >
          <Image
            src="/delivery.png"
            alt="Delivery service in UAE"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </motion.div>

      </section>

      {/* 📊 STATS */}
      <section className="bg-[#EBE9E1] px-6 py-16">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { number: "10+", label: "Years Experience" },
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

      {/* 🚀 CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4 text-[#E43D12]">
          Let’s Work Together
        </h2>

        <p className="text-gray-600 mb-6">
          Contact us today and start your journey with us.
        </p>

        <a
          href="/contact"
          className="bg-[#E43D12] text-white px-8 py-3 rounded-full hover:opacity-90 hover:scale-105 transition"
        >
          Contact Us
        </a>
      </section>

    </div>
  );
}