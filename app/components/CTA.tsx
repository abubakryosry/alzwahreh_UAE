import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#E43D12] text-white">

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20 text-center flex flex-col items-center gap-5">

        <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold leading-snug">
          Looking for a reliable clothing supplier?
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-md sm:max-w-2xl">
          Contact us now and get the best deals for bulk orders.
        </p>

        <Link href="/contact" className="w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-[#EFB11D] text-black px-6 sm:px-8 py-3 rounded-full font-semibold text-sm sm:text-base active:scale-95 transition">
            Contact Us
          </button>
        </Link>

      </div>

    </section>
  );
}