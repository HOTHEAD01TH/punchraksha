"use client";

import Image from "next/image";

const features = [
  {
    icon: "/section3/ginger.svg",
    title: "Crafted from 1000+ years",
    subtitle: "of Ayurvedic knowledge",
  },
  {
    icon: "/section3/doctor.svg",
    title: "Not Just Relief — A Root-",
    subtitle: "Cause Approach",
  },
  {
    icon: "/section3/satisfaction.svg",
    title: "Trusted by 300+",
    subtitle: "Customers Across India",
  },
  {
    icon: "/section3/quality.svg",
    title: "Pure Ingredients. Strict",
    subtitle: "Quality Checks.",
  },
  {
    icon: "/section3/refresh.svg",
    title: "Non-Habit",
    subtitle: "Forming Formula.",
  },
  {
    icon: "/section3/doctor.svg",
    title: "Formulated by",
    subtitle: "experienced Professionals",
  },
];

export default function Section3() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-[1550px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
          {/* Left Image */}
          <div className="relative w-full h-[350px] md:h-[650px]">
            <Image
              src="/section3/section-img.png"
              alt="Ayurvedic Products"
              fill
              className="object-contain"
            />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
              Measurable Standards.{" "}
              <span className="block">Visible Difference.</span>
            </h2>

            <p className="text-gray-600 text-base md:text-lg mb-10 leading-relaxed">
              We create safe and effective Ayurvedic solutions that focus on the
              root cause, not just temporary relief. Our goal is simple — natural
              ingredients, proper formulation, and results you can trust.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 relative">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm md:text-base">
                      {feature.title}
                    </p>
                    <p className="text-gray-600 text-xs md:text-sm">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
