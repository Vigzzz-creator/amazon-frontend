
import { ArrowRight } from "lucide-react";

function HeroBanner() {
  return (
    <section className="relative h-[300px] overflow-hidden bg-gradient-to-r from-[#dbeafe] via-[#f1f5f9] to-[#fed7aa] sm:h-[380px]">

      {/* Banner content */}
      <div className="relative z-10 max-w-xl px-6 py-12 sm:px-12 sm:py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-600">
          Welcome to Amazon
        </p>

        <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Discover something
          <br />
          amazing today.
        </h1>

        <p className="mt-4 max-w-md text-sm text-gray-700 sm:text-base">
          Explore electronics, books, fashion and more.
        </p>

        <button className="mt-6 flex items-center gap-2 rounded-md bg-[#febd69] px-5 py-3 font-semibold text-gray-900 transition hover:bg-[#f3a847]">
          Explore products
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Decorative shape */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/40 sm:h-96 sm:w-96" />

    </section>
  );
}

export default HeroBanner;
