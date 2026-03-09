"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [productMenu, setProductMenu] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(false);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <div className="relative z-50">

      {/* NAVBAR */}
      <nav className="w-full bg-white border-b h-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 h-full">

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="w-5 h-0.5 bg-gray-800"></span>
            <span className="w-5 h-0.5 bg-gray-800"></span>
            <span className="w-5 h-0.5 bg-gray-800"></span>
          </button>

          {/* Logo */}
          <Link href="/">
            <Image
              src="/home/logo.svg"
              alt="Panch Raksha"
              width={90}
              height={30}
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex flex-1 justify-center gap-20 font-semibold text-gray-800 relative">

            {/* Products */}
            <li
              className="relative flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setDesktopDropdown(true)}
              onMouseLeave={() => setDesktopDropdown(false)}
            >
              Products

              <svg width="10" height="7">
                <path d="M5 7L0 1.75L1.66 0L5 3.5L8.33 0L10 1.75L5 7Z" fill="#121212"/>
              </svg>

              {desktopDropdown && (
                <div className="absolute top-8 left-0 w-56 bg-white shadow-xl p-4 space-y-3">
                  <p className="border-b pb-2 cursor-pointer hover:text-green-700">
                    Constipation Relief Powder
                  </p>
                  <p className="border-b pb-2 cursor-pointer hover:text-green-700">
                    Piles Tablet
                  </p>
                  <p className="cursor-pointer hover:text-green-700">
                    Pain Relief Oil
                  </p>
                </div>
              )}
            </li>

            <li className="cursor-pointer flex items-center gap-2">
              Testimonials
              <svg width="10" height="7">
                <path d="M5 7L0 1.75L1.66 0L5 3.5L8.33 0L10 1.75L5 7Z" fill="#121212"/>
              </svg>
            </li>

            <li className="cursor-pointer">FREE Consultation</li>
            <li className="cursor-pointer">Blog</li>

          </ul>

          {/* Icons */}
          <div className="flex gap-4 items-center">
            <Image src="/home/cart.svg" alt="Cart" width={24} height={24}/>
            <Image src="/home/profile.svg" alt="Profile" width={24} height={24}/>
          </div>

        </div>
      </nav>

      {/* OVERLAY */}
      {isOpen && (
        <div
          className="absolute left-0 right-0 top-16 bottom-0 bg-black/40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`absolute left-0 top-16 h-[calc(100vh-64px)] w-[80%] max-w-[320px] bg-[#EEF9F5] transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 h-full flex flex-col font-semibold text-gray-800">

          {!productMenu ? (
            <>
              {/* Menu */}
              <div className="space-y-6">

                <div
                  className="flex justify-between cursor-pointer"
                  onClick={() => setProductMenu(true)}
                >
                  <span>Products</span>
                  <span>›</span>
                </div>

                <div className="flex justify-between cursor-pointer">
                  <span>Testimonials</span>
                  <span>›</span>
                </div>

                <div>FREE Consultation</div>
                <div>Blog</div>

              </div>

              {/* Order Tracking (moved slightly up) */}
              <div className="mt-auto mb-10">

                <hr className="my-6 border-gray-400" />

                <p className="text-sm mb-2">Order Tracking</p>

                <input
                  placeholder="enter order AWB number here"
                  className="w-full bg-gray-200 p-2 text-sm"
                />

                <button className="border mt-3 px-4 py-2 text-sm">
                  TRACK NOW
                </button>

              </div>
            </>
          ) : (
            <>
              {/* Back */}
              <button
                className="mb-6 flex items-center gap-2"
                onClick={() => setProductMenu(false)}
              >
                ← Return to main menu
              </button>

              <div className="space-y-5">
                <p>Constipation Relief Powder</p>
                <p>Piles Tablet</p>
                <p>Pain Relief Oil</p>

                <p className="flex justify-between">
                  Other Products <span>›</span>
                </p>
              </div>
            </>
          )}

        </div>
      </div>

    </div>
  );
}