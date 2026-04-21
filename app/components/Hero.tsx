"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#EBE9E1] relative overflow-hidden min-h-[85vh] flex items-center px-6 py-16">

      {/* Background */}
      <div className="absolute -top-32 -left-32 w-100 h-100 bg-[#FFA2B6] rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-100 h-100 bg-[#E43D12] rounded-full opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-4 gap-10 items-center">

        {/* 🧠 LEFT: TEXT */}
        <div className="lg:col-span-3 z-10 text-center lg:text-left">

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[42px] sm:text-[80px] lg:text-[120px] font-extrabold text-[#E43D12] leading-[0.9] tracking-tight"
          >
            ZWAHREH
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-medium mt-2 block"
          >
            Men & Women Collection
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-base lg:text-lg text-gray-700 mt-6 max-w-2xl"
          >
            Premium clothing supplier in UAE. We provide high-quality apparel for
            businesses and retailers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start"
          >
            <Link href="/catalog">
              <button className="bg-[#E43D12] cursor-pointer text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition">
                View Catalog
              </button>
            </Link>

            <Link href="/contact">
              <button className="border cursor-pointer border-[#E43D12] text-[#E43D12] px-6 py-3 rounded-full hover:bg-[#E43D12] hover:text-white transition">
                Contact Us
              </button>
            </Link>
          </motion.div>
        </div>

        {/* 🎴 RIGHT: DESKTOP (UNCHANGED LG) */}
        <div className="hidden lg:flex relative h-105 items-center justify-center">

          {/* 👨 Back Card */}
          <motion.div
            initial={{ opacity: 0, y: 80, rotate: -5 }}
            animate={{ opacity: 1, y: 0, rotate: -5 }}
            transition={{ duration: 0.8 }}
            className="absolute w-55 h-80 rounded-2xl overflow-hidden shadow-xl left-0 z-10"
          >
            <Image src="/1.webp" alt="Men" fill className="object-cover" />
          </motion.div>

          {/* 👩 Front Card */}
          <motion.div
            initial={{ opacity: 0, y: 120, rotate: 5 }}
            animate={{ opacity: 1, y: 40, rotate: 5 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="absolute w-55 h-80 rounded-2xl overflow-hidden shadow-2xl right-0 z-20"
          >
            <Image src="/2.webp" alt="Women" fill className="object-cover" />
          </motion.div>
        </div>

        {/* 📱 MOBILE ONLY (NEW) */}
        <div className="flex lg:hidden justify-center gap-4 mt-10">
          
          <div className="w-35 h-50 rounded-xl overflow-hidden shadow-lg">
            <Image src="/1.webp" alt="Men" width={140} height={200} className="object-cover" />
          </div>

          <div className="w-35 h-50 rounded-xl overflow-hidden shadow-lg">
            <Image src="/2.webp" alt="Women" width={140} height={200} className="object-cover" />
          </div>

        </div>

      </div>
    </section>
  );
}