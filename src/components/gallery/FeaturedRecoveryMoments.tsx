"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Disc } from "lucide-react";
import {
  featuredRecoveryMomentsData,
  type FeaturedRecoveryMomentsData,
} from "@/data/featuredRecoveryMoments";

export interface FeaturedRecoveryMomentsProps {
  data?: FeaturedRecoveryMomentsData;
}

export default function FeaturedRecoveryMoments({
  data = featuredRecoveryMomentsData,
}: FeaturedRecoveryMomentsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = data.slides.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      goNext();
    }, data.autoSlideIntervalMs);

    return () => window.clearInterval(timer);
  }, [data.autoSlideIntervalMs, goNext, isPaused, slideCount]);

  const currentSlide = data.slides[activeIndex];

  return (
    <section
      aria-labelledby="featured-recovery-moments-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="w-full bg-white px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row + Top-Right Controls */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-[680px]">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              <Disc aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{data.eyebrow}</span>
            </p>

            <h2
              id="featured-recovery-moments-heading"
              className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.heading}
            </h2>

            <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {data.subtitle}
            </p>
          </div>

          {/* Top-Right Prev / Next Buttons */}
          <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured recovery moment"
              className="flex h-10 w-11 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-[#F4F6F9] text-[#111827] transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured recovery moment"
              className="flex h-10 w-11 cursor-pointer items-center justify-center rounded-md bg-primary text-white shadow-[0_6px_16px_rgba(230,26,36,0.28)] transition-colors duration-200 hover:bg-primary-hover"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Slide Viewport */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0B0D11] shadow-[0_18px_45px_rgba(16,24,40,0.12)]">
          <div className="relative min-h-[380px] w-full sm:min-h-[430px] lg:min-h-[470px]">
            {data.slides.map((slide, idx) => {
              const isActive = idx === activeIndex;

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    sizes="100vw"
                    priority={idx === 0}
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/68 to-black/25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25"
                  />
                </div>
              );
            })}

            {/* Slide Content Overlay */}
            <div className="relative z-10 flex min-h-[380px] flex-col justify-end p-6 text-white sm:min-h-[430px] sm:p-10 lg:min-h-[470px] lg:p-12">
              <div className="max-w-[680px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    {currentSlide.caseLabel}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/80">
                    {currentSlide.locationMeta}
                  </span>
                </div>

                <h3 className="mt-4 text-[clamp(1.65rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
                  {currentSlide.title}
                </h3>

                <p className="mt-3.5 max-w-[620px] text-sm leading-[1.7] text-white/85 sm:text-[15px]">
                  {currentSlide.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#FF5A63]">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span>{currentSlide.highlightNote}</span>
                  </span>
                  <span className="text-white/75">
                    {currentSlide.destinationNote}
                  </span>
                </div>
              </div>

              {/* Bottom-Right Slide Indicators */}
              <div
                role="tablist"
                aria-label="Select featured recovery moment"
                className="mt-6 flex items-center justify-end gap-2"
              >
                {data.slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={slide.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-label={`Show ${slide.caseLabel}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 bg-primary"
                          : "w-2.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}