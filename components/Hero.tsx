"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const desktopBanners = ["/home/banner.png", "/home/banner2.png", "/home/banner3.png"];
  const mobileBanners = ['/home/banner-mobile.png', '/home/banner-mobile2.png', '/home/banner-mobile3.png'];
  const banners = isMobile ? mobileBanners : desktopBanners;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <section className="w-full relative">
      <div className="relative w-full h-[300px] md:h-[640px] overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute w-full h-full transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={banner}
              alt="Banner"
              fill
              priority={index === 0}
              className="object-cover md:object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}