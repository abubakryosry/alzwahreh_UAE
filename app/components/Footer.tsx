"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#EBE9E1] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-4 gap-10 items-start">

        {/* Brand */}
        <div>
          <Link href="/">
            <h2 className="text-2xl font-bold text-[#E43D12]">
              AL ZWAHREH
            </h2>
          </Link>
          <p className="text-sm text-gray-600 mt-4 max-w-sm">
            Premium clothing supplier in UAE. High-quality apparel for businesses
            and retailers.
          </p>
        </div>

       
        {/* Links */}
        <div className="flex flex-col gap-3 text-sm font-medium text-gray-700">
          <h3 className="text-black font-semibold mb-2">Quick Links</h3>
          <Link href="/" className="hover:text-[#E43D12] transition">Home</Link>
          <Link href="/catalog" className="hover:text-[#E43D12] transition">Catalog</Link>
          <Link href="/about" className="hover:text-[#E43D12] transition">About</Link>
          <Link href="/contact" className="hover:text-[#E43D12] transition">Contact</Link>
        </div>

 {/* Our Office */}
<div className="text-sm text-gray-700 space-y-2">
  <h3 className="text-black font-semibold mb-3">Our Office</h3>

  <p className="leading-relaxed text-gray-600">
    Office 105-4, Riqaa Al Buteen Plaza Building,
    Al Muraqqabat, Deira, Dubai, UAE
  </p>

  <p>
    <span className="text-gray-500 text-xs uppercase tracking-wide block mb-0.5">Phone</span>
    <a href="tel:+97145790314" className="hover:text-[#E43D12] transition font-medium">
      +971 45 790 314
    </a>
  </p>

  <p>
    <span className="text-gray-500 text-xs uppercase tracking-wide block mb-0.5">Email</span>
    <a href="mailto:info@alzwahreh.com" className="hover:text-[#E43D12] transition font-medium">
      info@alzwahreh.com
    </a>
  </p>
  <p>
    <span className="text-gray-500 text-xs uppercase tracking-wide block mb-0.5">PO Box</span>
       22519
  </p>
</div>

        {/* Get in Touch */}
        <div>
          <h3 className="text-black font-semibold mb-2">Get in Touch</h3>
          <p className="text-sm text-gray-600">
            Ready to work with us? Let’s build something great together.
          </p>

          <Link href="/contact">
            <button className="mt-5 bg-[#E43D12] text-white px-5 py-2 rounded-full shadow hover:scale-105 transition">
              Contact Us
            </button>
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} AL ZWAHREH. All rights reserved.
        <br />
        All copyrights goes to ISSAM ALZWAHREH GOODS WHOLESALERS CO. L.L.C S.O.C
      </div>
    </footer>
  );
}
