"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, Package, Star } from "lucide-react";

const features = [
  {
    title: "High Quality",
    desc: "Premium materials and carefully selected fabrics.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Delivery",
    desc: "Quick and reliable shipping across UAE.",
    icon: Truck,
  },
  {
    title: "Bulk Orders",
    desc: "Special pricing for large quantity purchases.",
    icon: Package,
  },
  {
    title: "Trusted Partner",
    desc: "Trusted by retailers and businesses.",
    icon: Star,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#EBE9E1] px-6 py-10">

      {/* Title */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#E43D12]">
          Why Choose Us
        </h2>
        <p className="text-gray-500 mt-2">
          We deliver quality, reliability, and value
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition group"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#E43D12]/10 text-[#E43D12] mb-4 group-hover:scale-110 transition">
                <Icon size={24} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2">
                {item.title}
              </h3>

              {/* Desc */}
              <p className="text-gray-500 text-sm">
                {item.desc}
              </p>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}