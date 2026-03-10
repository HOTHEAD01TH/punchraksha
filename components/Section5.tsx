"use client";

import Image from "next/image";
import { useState, useRef } from "react";

interface Testimonial {
  id: number;
  name: string;
  condition: string;
  rating: number;
  image: string;
  youtubeLink: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "कृष्णा",
    condition: "(Constipation)",
    rating: 5,
    image: "/section5/Rectangle 40416.png",
    youtubeLink: "https://www.youtube.com/watch?v=",
  },
  {
    id: 2,
    name: "कृष्णा",
    condition: "(Kabz)",
    rating: 5,
    image: "/section5/Rectangle 40417.png",
    youtubeLink: "https://www.youtube.com/watch?v=",
  },
  {
    id: 3,
    name: "बवासीर",
    condition: "(Bawaseer)",
    rating: 5,
    image: "/section5/Rectangle 40418.png",
    youtubeLink: "https://www.youtube.com/watch?v=",
  },
  {
    id: 4,
    name: "कृष्णा",
    condition: "(kabz)",
    rating: 5,
    image: "/section5/Rectangle 40419.png",
    youtubeLink: "https://www.youtube.com/watch?v=",
  },
];

const StarSVG = () => (
  <svg width="15" height="15" viewBox="0 0 23 22" fill="none">
    <path
      d="M11.4127 19L4.35926 21.7082L5 14.5L0 8.2918L7 6.5L11.4127 0L15.5 6.5L22.8253 8.2918L18.4661 14.6894V21.7082L11.4127 19Z"
      fill="#E99A55"
    />
  </svg>
);

export default function Section5() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const width = scrollRef.current.offsetWidth * 0.8;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-[1550px] mx-auto px-4 md:px-6">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center mb-12 md:mb-16 text-gray-900">
          See What Our Customers Say About
          <span className="block">Our Piles Medicine</span>
        </h2>

        {/* MOBILE CAROUSEL */}
        <div
          ref={scrollRef}
          className="flex md:hidden overflow-x-auto overflow-y-hidden snap-x snap-mandatory gap-2 pb-6 scrollbar-hide px-4"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="min-w-[84%] shrink-0 snap-start bg-white flex flex-col sm:min-w-[72%]"
            >
              {/* Card Border Container */}
              <div className="border-4 border-[#2f8042] overflow-hidden">
                {/* Image Section */}
                <div className="relative w-full h-[500px] bg-gray-100">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content Section */}
                <div className="p-6 bg-white">
                  {/* Name */}
                  <p className="text-base font-semibold text-gray-900 text-center">
                    {testimonial.name}
                  </p>

                  {/* Watch Video Button */}
                  <a
                    href={testimonial.youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#045830] text-white font-semibold py-3 rounded-lg text-center hover:bg-[#034620] transition mt-4"
                  >
                    WATCH VIDEO
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE CAROUSEL CONTROLS */}
        <div className="flex md:hidden justify-between px-2 mt-4 gap-4">
          <button
            onClick={() => scroll("left")}
            className="bg-[#045830] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#034620] transition"
          >
            ← Previous
          </button>

          <button
            onClick={() => scroll("right")}
            className="bg-[#045830] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#034620] transition"
          >
            Next →
          </button>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4 justify-center">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white flex flex-col">
              {/* Card Border Container */}
              <div className="border-4 border-[#2f8042] overflow-hidden">
                {/* Image Section */}
                <div className="relative w-full h-[500px] bg-gray-100">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content Section */}
                <div className="p-6 bg-white">
                  {/* Name */}
                  <p className="text-base font-semibold text-gray-900 text-center">
                    {testimonial.name}
                  </p>

                  {/* Watch Video Button */}
                  <a
                    href={testimonial.youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#045830] text-white font-semibold py-3 rounded-lg text-center hover:bg-[#034620] transition mt-4"
                  >
                    WATCH VIDEO
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Browse Products Button */}
        <div className="flex justify-center mt-12">
          <button className="bg-[#045830] text-white font-semibold py-3 px-10 rounded-lg hover:bg-[#034620] transition text-lg">
            BROWSE OUR PRODUCTS
          </button>
        </div>
      </div>
    </section>
  );
}
