"use client";

import Image from "next/image";

const shopLinks = [
  "Constipation Relief Powder",
  "Piles Medicine",
  "Shilajit",
  "Ashwagandha",
  "Pain Relief Oil",
  "Pain Relief Powder",
];

const companyLinks = [
  "About Us",
  "Testimonial",
  "Blog",
  "Contact Us",
  "Terms & Conditions",
  "Privacy Policy",
  "Refund policy",
];

const socialLinks = [
  { icon: "/footer/facebook.svg", alt: "Facebook", href: "#" },
  { icon: "/footer/instagram.svg", alt: "Instagram", href: "#" },
  { icon: "/footer/whatsapp.svg", alt: "WhatsApp", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#045930] py-10 text-white md:py-12">
      <div className="mx-auto max-w-[1550px] px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.9fr_0.9fr_1.05fr] lg:gap-8">
          <div>
            <div className="relative h-[68px] w-[150px]">
              <Image
                src="/footer/logo.svg"
                alt="Punch Raksha"
                fill
                className="object-contain object-left"
              />
            </div>

            <h3 className="mt-6 max-w-[330px] text-[1rem] font-normal leading-[1.3] md:text-[1.6rem]">
              Empowering your journey to holistic wellness
            </h3>

            <p className="mt-3 max-w-[280px] text-[0.98rem] leading-[1.55] text-white/95 md:text-base">
              We are dedicated to helping you achieve your health and wellness
              goals through personalized support and expert guidance.
            </p>

            <div className="mt-6 flex gap-5">
              {socialLinks.map((item) => (
                <a
                  key={item.alt}
                  href={item.href}
                  aria-label={item.alt}
                  className="relative h-[44px] w-[44px] transition hover:scale-105"
                >
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    fill
                    className="object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[1rem] font-semibold uppercase tracking-[0.04em]">
              Shop v
            </h4>

            <div className="mt-5 flex flex-col gap-4 text-[1rem] leading-[1.3] md:text-[1.05rem]">
              {shopLinks.map((link) => (
                <a key={link} href="#" className="w-fit transition hover:text-white/80">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:border-r lg:border-white/70 lg:pr-6">
            <h4 className="text-[1rem] font-semibold uppercase tracking-[0.04em]">
              Company v
            </h4>

            <div className="mt-5 flex flex-col gap-4 text-[1rem] leading-[1.3] md:text-[1.05rem]">
              {companyLinks.map((link) => (
                <a key={link} href="#" className="w-fit transition hover:text-white/80">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:pl-6">
            <h4 className="text-[1rem] font-semibold leading-none">
              Order Tracking
            </h4>

            <input
              type="text"
              placeholder="enter order AWB number here"
              className="mt-4 h-[46px] w-full max-w-[360px] rounded-none border-none bg-[#dddddd] px-4 text-sm text-[#5a5a5a] outline-none placeholder:text-[#6c6c6c]"
            />

            <button className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#ececec] px-5 text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-[#045930] transition hover:bg-white">
              Track Now
            </button>

            <div className="mt-8 h-px w-full max-w-[320px] bg-white/80"></div>

            <h4 className="mt-7 text-[1rem] font-semibold">
              Question? - Email us v
            </h4>

            <a
              href="mailto:nithastu.care@gmail.com"
              className="mt-5 flex items-center gap-3 text-[1rem] leading-none transition hover:text-white/80 md:text-[1.05rem]"
            >
              <span className="relative h-5 w-5 shrink-0">
                <Image
                  src="/footer/email.svg"
                  alt="Email"
                  fill
                  className="object-contain"
                />
              </span>
              <span>nithastu.care@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
