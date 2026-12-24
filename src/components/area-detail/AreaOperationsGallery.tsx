"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AreaOperationsGalleryData } from "@/data/areaDetailData";

export interface AreaOperationsGalleryProps {
  data: AreaOperationsGalleryData;
}

export default function AreaOperationsGallery({
  data,
}: AreaOperationsGalleryProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = data.items.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Rotate items based on startIndex so arrows cycle smoothly across all slides
  const orderedItems = [
    ...data.items.slice(startIndex),
    ...data.items.slice(0, startIndex),
  ];

  return (
    <section
      aria-labelledby="area-operations-gallery-heading"
      className="w-full bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header + Top-Right Arrow Controls */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[740px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              {data.eyebrow}
            </p>

            <h2
              id="area-operations-gallery-heading"
              className="mt-2 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.title}
            </h2>

            <p className="mt-2 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous gallery item"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-[#F4F6F9] text-[#111827] transition-colors duration-200 hover:border-primary hover:bg-white hover:text-primary"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next gallery item"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-[#F4F6F9] text-[#111827] transition-colors duration-200 hover:border-primary hover:bg-white hover:text-primary"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Responsive Operations Grid */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderedItems.slice(0, 4).map((item) => (
            <article
              key={item.id}
              className="group relative h-[280px] w-full overflow-hidden rounded-2xl bg-[#0D0F14] shadow-[0_8px_24px_rgba(16,24,40,0.08)] sm:h-[300px] lg:h-[320px]"
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Bottom Dark Gradient Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
              />

              {/* Overlay Text */}
              <div className="absolute right-5 bottom-5 left-5 z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                  {item.label}
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold leading-snug tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}