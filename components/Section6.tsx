"use client";

import Image from "next/image";

export default function Section6() {
  return (
    <section className="w-full bg-[#f3f3f3] py-12 md:py-14">
      <div className="max-w-[1550px] mx-auto px-4 md:px-6">
        <div className="overflow-hidden rounded-[28px] bg-white md:grid md:grid-cols-[1.02fr_1fr]">
          <div className="relative min-h-[260px] md:min-h-[440px]">
            <Image
              src="/section6/doctor.png"
              alt="Doctor available for consultation"
              fill
              className="object-cover object-center"
            />
          </div>

          <div className="bg-[radial-gradient(circle_at_top_right,_#1ad263_0%,_#0e8d46_28%,_#07562d_64%,_#064223_100%)] px-6 py-7 text-white sm:px-8 md:px-9 md:py-9 lg:px-12">
            <h2 className="max-w-[110ch] text-3xl font-semibold leading-[1.16] md:text-[36px] lg:text-[42px]">
              Have Questions About Our Product? We&apos;re Here to Help.
            </h2>

            <div className="mb-4 mt-4 md:mb-6 md:mt-5">
              <svg
                width="72"
                height="72"
                viewBox="0 0 72 72"
                fill="none"
                aria-hidden="true"
                className="h-10 w-10 md:h-[48px] md:w-[48px]"
              >
                <path
                  d="M36 10V58M36 58L18 40M36 58L54 40"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="max-w-[34rem] text-base font-semibold leading-relaxed md:text-[1.2rem] md:leading-[1.35]">
              You can directly talk to our expert for personalized guidance.
            </p>

            <p className="mt-4 max-w-[36rem] text-sm leading-relaxed text-white/95 md:mt-5 md:text-[0.95rem] md:leading-[1.55]">
              Our experienced team is here to understand your concerns and
              provide the right guidance. Whether you have questions about
              usage, duration, diet, or daily habits, you will receive clear
              and practical support tailored to your needs. This helps ensure
              you get the best possible results from our products safely and
              effectively, with complete confidence and long-term health
              support.
            </p>

            <button className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-[18px] bg-white px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#0a4f2c] transition hover:bg-[#f1f5f2] md:mt-8 md:min-h-[58px] md:px-8 md:text-sm">
              Take Consultation Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
