"use client";

import Image from "next/image";

const badges = [
  "/section4/Group 51.svg",
  "/section4/Group 52.svg",
  "/section4/Group 53.svg",
  "/section4/Group 54.svg",
  "/section4/Group 55.svg",
  "/section4/Group 56.svg",
];

export default function Section4() {
  return (
    <section className="w-full relative py-8 md:py-12 bg-[#2f8042]">
      {/* Background with gradient fade - white on sides */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 pointer-events-none"></div>
      
      <div className="relative max-w-[1550px] mx-auto px-4 md:px-6">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white">
            Powerful Ayurvedic Care for
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white">
            Complete Piles Support
          </h2>
        </div>

        {/* SVG Grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-1 md:gap-0">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center justify-center py-3 md:py-4 relative group hover:scale-110 transition-transform"
            >
              {/* SVG Item */}
              <div className="relative w-20 h-20 md:w-28 md:h-28">
                <Image
                  src={badge}
                  alt={`Badge ${index + 1}`}
                  fill
                  className="object-contain"
                />
              </div>

              {/* White Separator Line - Right side (except last item on desktop) */}
              {index < badges.length - 1 && (
                <div className="absolute right-0 h-20 w-0.5 bg-white opacity-40"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    );
}
