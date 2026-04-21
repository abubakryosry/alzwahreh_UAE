"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  image: string;
  category: string;
};

export default function CatalogClient({
  products,
}: {
  products: Product[];
}) {
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    categories: [] as string[],
  });

  const categories = ["All", "Men", "Women", "Kids"];

  const filteredAll =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  const filtered = filteredAll.slice(0, 27);

  const toggleCategory = (cat: string) => {
    setForm((prev) => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== cat)
          : [...prev.categories, cat],
      };
    });
  };

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      setShowForm(false);
      setSent(false);
      setForm({ name: "", email: "", phone: "", company: "", categories: [] });
    }, 2000);
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen">

      {/* HERO */}
      <section className="text-center py-12 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-[#E43D12]"
        >
          Product Catalog
        </motion.h1>
        <p className="text-gray-500 mt-2 text-sm">
          Explore our wholesale fashion collection in UAE
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-16 grid lg:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <div className="bg-[#EBE9E1] p-5 rounded-xl h-fit space-y-1">
          <h3 className="font-bold mb-3 text-[#E43D12] text-sm uppercase tracking-wide">
            Categories
          </h3>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`block w-full text-left py-2 px-3 rounded-sm text-sm transition ${
                category === cat
                  ? "bg-[#E43D12] text-white font-medium"
                  : "hover:bg-white/70 text-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}

          {/* Request Full Catalog — always visible in sidebar */}
          <div className="pt-4">
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-[#E43D12] text-white text-sm py-2.5 px-4 rounded-sm hover:opacity-90 transition font-medium"
            >
              Request Full Catalog
            </button>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="lg:col-span-3 space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="relative w-full h-56 bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm text-gray-800">{product.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{product.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">

            {!sent ? (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-bold text-[#E43D12]">
                    Request Full Catalog
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-3">
                  <input
                    placeholder="Full Name"
                    className="w-full border border-gray-200 p-2.5 rounded-sm text-sm focus:outline-none focus:border-[#E43D12] transition"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />

                  <input
                    placeholder="Email Address"
                    type="email"
                    className="w-full border border-gray-200 p-2.5 rounded-sm text-sm focus:outline-none focus:border-[#E43D12] transition"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />

                  {/* Phone with UAE default */}
                  <div className="flex gap-2">
                    <div className="flex items-center border border-gray-200 rounded-sm px-3 text-sm text-gray-500 bg-gray-50 whitespace-nowrap">
                      🇦🇪 +971
                    </div>
                    <input
                      placeholder="Mobile Number"
                      type="tel"
                      className="flex-1 border border-gray-200 p-2.5 rounded-sm text-sm focus:outline-none focus:border-[#E43D12] transition"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <input
                    placeholder="Company Name"
                    className="w-full border border-gray-200 p-2.5 rounded-sm text-sm focus:outline-none focus:border-[#E43D12] transition"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Select Categories
                    </p>
                    <div className="flex gap-4">
                      {["Men", "Women", "Kids"].map((cat) => (
                        <label key={cat} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form.categories.includes(cat)}
                            onChange={() => toggleCategory(cat)}
                            className="accent-[#E43D12]"
                          />
                          {cat}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSend}
                  className="w-full mt-5 bg-[#E43D12] text-white py-2.5 rounded-sm text-sm font-medium hover:opacity-90 transition"
                >
                  Send Request
                </button>
              </>
            ) : (
              <div className="text-center py-10 font-semibold text-green-600">
                Request sent successfully ✔
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}