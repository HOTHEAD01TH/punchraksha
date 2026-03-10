"use client";

import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    image: "/blog/Rectangle 40319.png",
    title: "The Importance of Hydration: Why Water is Essential for Your Health",
    href: "#",
  },
  {
    id: 2,
    image: "/blog/Rectangle 40407.png",
    title: "Understanding Nutrient Density: What to Look for in Your Diet",
    href: "#",
  },
  {
    id: 3,
    image: "/blog/Rectangle 40408.png",
    title: "The Role of Sleep in Health and Wellness: Tips for Better Rest",
    href: "#",
  },
];

export default function Section7() {
  return (
    <section className="w-full bg-[#edfaf6] pb-16 pt-0 md:pb-24">
      <div className="h-px w-full bg-black"></div>

      <div className="mx-auto max-w-[1550px] px-4 pt-16 md:px-6 md:pt-24">
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="text-4xl font-semibold text-[#111111] md:text-5xl lg:text-[58px]">
            Informative Health Blog
          </h2>

          <p className="mx-auto mt-5 max-w-[880px] text-base leading-relaxed text-[#2d2d2d] md:text-[1.15rem] md:leading-[1.6]">
            Ready to expand your knowledge and inspire your wellness journey?
            Our blog is a treasure trove of articles designed to educate and
            motivate you.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <a
              key={post.id}
              href={post.href}
              className="group flex flex-col"
            >
              <article className="flex flex-col">
                <div className="relative aspect-[1.22/0.64] overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <h3 className="mt-5 text-center text-xl font-semibold leading-[1.35] text-[#111111] transition group-hover:text-[#066b34] md:text-[1.65rem]">
                  {post.title}
                </h3>
              </article>
            </a>
          ))}
        </div>

        <div className="mt-9 flex justify-center md:mt-10">
          <a
            href="#"
            className="inline-flex min-h-[62px] items-center justify-center rounded-[16px] bg-[#066b34] px-8 text-base font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#055728] md:px-10 md:text-[1.05rem]"
          >
            Read More Blog
          </a>
        </div>
      </div>
    </section>
  );
}
