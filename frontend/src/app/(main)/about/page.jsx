"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const AboutEarthHandArt = () => {
  const router = useRouter();

  useEffect(() => {
    // Prefetch target routes for instant navigation
    router.prefetch?.("/collection");
    router.prefetch?.("/contact");
  }, [router]);

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-[#f0f4f8] to-[#e2e8f0]">
      {/* Decorative background accents (non-interactive) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-60px] right-[-60px] w-72 h-72 bg-[#d97706]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-96 h-96 bg-[#2b6cb0]/10 blur-3xl rounded-full"></div>
      </div>
      
      {/* LEFT SIDE: TEXT SECTION */}
      <div className="md:w-1/2 w-full flex items-center px-10 py-14 bg-white shadow-md mx-auto rounded-2xl">
        <div className="max-w-xl mx-auto space-y-6">
          <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold rounded-full bg-[#ebf5ff] text-[#2b6cb0] tracking-wide">
            Handcrafted • Sustainable • Cultural
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#2a4365] mb-4">
            About <span className="text-[#d97706] hover:text-[#b45309] transition-colors duration-300">EarthHandArt</span>
          </h1>

          <p className="text-lg text-gray-800 leading-relaxed">
            In a world chasing speed, there’s a quiet magic in slowing down — in molding, shaping, and firing. Each handcrafted piece speaks of human soul and muddy hands.
          </p>

          <p className="text-md text-gray-700 leading-relaxed">
            These are not just decor pieces. They are relics of culture — sculpted by generational artisans using clay, fire, and instinct. In every curve, there's heritage.
          </p>

          <p className="text-md text-gray-700 leading-relaxed">
            The process is raw. Organic. Honest. Every imperfection adds to its character — proof that it was shaped by hands, not by machines.
          </p>

          <p className="text-md text-gray-700 leading-relaxed">
            When you hold one of these pieces, you’re holding more than just pottery — you’re holding history, soul, and generations of mastery.
          </p>

          <blockquote className="border-l-4 border-[#d97706]/60 pl-4 text-[#2a4365] italic text-lg">
            Because what’s made by hand is remembered by heart.
          </blockquote>

          {/* Call to Actions */}
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/collection"
              prefetch
              scroll
              aria-label="Explore the EarthHandArt collection"
              className="bg-[#2b6cb0] text-white font-semibold py-3 px-6 rounded-full shadow-md hover:bg-[#234e86] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2b6cb0] transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Explore Collection
            </Link>
            <Link
              href="/contact"
              prefetch
              scroll
              aria-label="Contact EarthHandArt"
              className="bg-white border border-[#2b6cb0] text-[#2b6cb0] font-semibold py-3 px-6 rounded-full shadow-md hover:bg-[#ebf5ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2b6cb0] transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutEarthHandArt;
