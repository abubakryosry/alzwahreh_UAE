"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-black/5 relative z-50 bg-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-0 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-xl sm:text-2xl font-bold text-[#E43D12] tracking-tight">
            AL ZWAHREH
          </h1>
        </Link>
        

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-[#E43D12] transition">Home</Link>
          <Link href="/catalog" className="hover:text-[#E43D12] transition">Catalog</Link>
          <Link href="/about" className="hover:text-[#E43D12] transition">About</Link>
          <Link href="/contact" className="hover:text-[#E43D12] transition">Contact</Link>
        </div>

        {/* 🍔 Burger */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-[#E43D12]"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h1 className="text-xl font-bold text-[#E43D12]">
                AL ZWAHREH
              </h1>

              <button onClick={() => setOpen(false)}>
                <X size={28} />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col items-center justify-center flex-1 gap-8 text-xl font-medium">

              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>

              <Link href="/catalog" onClick={() => setOpen(false)}>
                Catalog
              </Link>

              <Link href="/about" onClick={() => setOpen(false)}>
                About
              </Link>

              <Link href="/contact" onClick={() => setOpen(false)}>
                Contact
              </Link>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}