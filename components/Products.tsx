"use client";

import Image from "next/image";
import { useState, useRef } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Constipation Relief Powder",
    category: "Constipation | Regular Bowel Movements",
    description: "",
    price: 981,
    originalPrice: 1402,
    discount: 30,
    rating: 4.7,
    reviews: 489,
    image: "/products/product1.png",
  },
  {
    id: 2,
    name: "Constipation Relief Powder",
    category: "Constipation | Regular Bowel Movements",
    description: "",
    price: 981,
    originalPrice: 1402,
    discount: 30,
    rating: 4.7,
    reviews: 489,
    image: "/products/product2.png",
  },
  {
    id: 3,
    name: "Constipation Relief Powder",
    category: "Constipation | Regular Bowel Movements",
    description: "",
    price: 981,
    originalPrice: 1402,
    discount: 30,
    rating: 4.7,
    reviews: 489,
    image: "/products/product3.png",
  },
  {
    id: 4,
    name: "Constipation Relief Powder",
    category: "Constipation | Regular Bowel Movements",
    description: "",
    price: 981,
    originalPrice: 1402,
    discount: 30,
    rating: 4.7,
    reviews: 489,
    image: "/products/product4.png",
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

const ArrowLeft = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 18L9 12L15 6"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRight = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 18L15 12L9 6"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Products() {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateQuantity = (productId: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const width = scrollRef.current.offsetWidth * 0.8;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-[#DAEFDC] py-20">
      <div className="max-w-[1550px] mx-auto px-4 md:px-6">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-12 md:mb-16 text-gray-900">
          Our Best Selling Products
        </h2>

        {/* MOBILE CAROUSEL */}
        <div
          ref={scrollRef}
          className="flex md:hidden overflow-x-auto overflow-y-hidden snap-x snap-mandatory gap-4 pb-6 scrollbar-hide"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[85%] snap-start bg-white shadow-md pt-1 pb-6 px-6 flex flex-col"
            >
              <div className="relative w-full h-[300px] mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain scale-110"
                />
              </div>

              <div className="text-center flex flex-col flex-grow">

                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {product.name}
                </h3>

                {/* responsive category */}
                <p className="text-sm text-gray-600 mb-4 md:whitespace-nowrap">
                  {product.category}
                </p>

                <div className="flex flex-col items-center mb-4 border-b border-black pb-4">

                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <StarSVG key={i} />
                      ))}
                    </div>

                    <span className="text-sm text-gray-600">
                      {product.rating} rating | {product.reviews} review
                    </span>
                  </div>

                </div>

                <div className="flex justify-center items-center gap-3 mb-5 mt-3">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{product.price}
                  </span>

                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>

                  <span className="text-xs font-semibold bg-green-700 text-white px-3 py-1 rounded">
                    {product.discount}% OFF
                  </span>
                </div>

                <select className="w-full border border-gray-300 rounded-md px-3 py-3 text-sm mb-4 cursor-pointer">
                  <option>PACK OF 1</option>
                  <option>PACK OF 2</option>
                  <option>PACK OF 3</option>
                </select>

                <div className="flex gap-3 mt-auto">

                  <div className="flex items-center bg-gray-100 rounded-md px-3">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      className="text-lg px-2"
                    >
                      -
                    </button>

                    <span className="px-3 text-sm">
                      {quantities[product.id] || 1}
                    </span>

                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="text-lg px-2"
                    >
                      +
                    </button>
                  </div>

                  <button className="flex-1 bg-[#045830] text-white font-semibold py-3 rounded-lg hover:bg-[#034620] transition">
                    BUY NOW
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex md:hidden justify-center gap-4 mt-4">
          <button onClick={() => scroll("left")} className="bg-green-100 border-2 border-green-600 rounded-lg p-3 hover:bg-green-200 transition">
            <ArrowLeft />
          </button>

          <button onClick={() => scroll("right")} className="bg-green-100 border-2 border-green-600 rounded-lg p-3 hover:bg-green-200 transition">
            <ArrowRight />
          </button>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md hover:shadow-lg transition pt-1 pb-6 px-6 flex flex-col"
            >
              <div className="relative w-full h-[340px] mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain scale-110"
                />
              </div>

              <div className="text-center flex flex-col flex-grow">

                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {product.name}
                </h3>

                <p className="text-base text-gray-600 whitespace-nowrap mb-4">
                  {product.category}
                </p>

                <div className="flex flex-col items-center mb-4 border-b border-black pb-4">

                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <StarSVG key={i} />
                      ))}
                    </div>

                    <span className="text-base text-gray-600">
                      {product.rating} rating | {product.reviews} review
                    </span>
                  </div>

                </div>

                <div className="flex justify-center items-center gap-3 mb-5 mt-3">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{product.price}
                  </span>

                  <span className="text-xl text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>

                  <span className="text-sm font-semibold bg-green-700 text-white px-3 py-1 rounded">
                    {product.discount}% OFF
                  </span>
                </div>

                <select className="w-full border border-gray-300 rounded-md px-3 py-3 text-sm mb-4 cursor-pointer">
                  <option>PACK OF 1</option>
                  <option>PACK OF 2</option>
                  <option>PACK OF 3</option>
                </select>

                <div className="flex gap-3 mt-auto">

                  <div className="flex items-center bg-gray-100 rounded-md px-3">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      className="text-lg px-2"
                    >
                      -
                    </button>

                    <span className="px-3 text-sm">
                      {quantities[product.id] || 1}
                    </span>

                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="text-lg px-2"
                    >
                      +
                    </button>
                  </div>

                  <button className="flex-1 bg-[#045830] text-white font-semibold py-3 rounded-lg hover:bg-[#034620] transition">
                    BUY NOW
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}