"use client";

import { motion } from "framer-motion";

export default function ContactClient() {
  return (
    <div className="bg-white">

      {/* 🔥 HERO */}
      <section className="bg-[#EBE9E1] px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-bold text-[#E43D12]"
        >
          Contact Us
        </motion.h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Get in touch with us for orders, inquiries, or partnerships.
        </p>
      </section>

      {/* 📞 CONTACT INFO */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">

        {/* Info */}
        <div className="space-y-6">

          <div>
            <h3 className="text-lg font-semibold text-[#E43D12]">Address</h3>
            <p className="text-gray-600 mt-1">
              Office 105-4, Riqaa Al Buteen Plaza Building  
              Al Muraqqabat, Deira, Dubai, UAE
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#E43D12]">Working Hours</h3>
            <p className="text-gray-600 mt-1">
              Monday - Friday: 8:00 AM - 4:00 PM
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#E43D12]">Phone</h3>
            <a
              href="tel:+971522131465"
              className="text-gray-600 hover:text-[#E43D12]"
            >
              +971 52 213 1465
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#E43D12]">Email</h3>
            <a
              href="mailto:info@alzwahreh.com"
              className="text-gray-600 hover:text-[#E43D12]"
            >
              info@alzwahreh.com
            </a>
          </div>

        </div>

        {/* Map */}
        <div className="w-full h-87.5 rounded-2xl overflow-hidden shadow">
          <iframe
            src="https://maps.google.com/maps?q=Al%20Muraqqabat%20Deira%20Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          ></iframe>
        </div>

      </section>

    </div>
  );
}