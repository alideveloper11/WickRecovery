"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type {
  ServiceFieldGalleryData,
  ServiceGalleryCard,
} from "@/data/serviceDetailData";

export interface ServiceFieldGalleryProps {
  data: ServiceFieldGalleryData;
}

export default function ServiceFieldGallery({
  data,
}: ServiceFieldGalleryProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCard, setSelectedCard] = useState<ServiceGalleryCard | null>(
    null
  );
  const [isPausedTop, setIsPausedTop] = useState(false);

  const slideCount = data.featuredSlides.length;
  const intervalMs = data.autoSlideIntervalMs ?? 4500;

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  // Top featured slider auto-play (right to left)
  useEffect(() => {
    if (slideCount <= 1 || isPausedTop) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(goNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [goNext, intervalMs, isPausedTop, slideCount]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!selectedCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCard(null);
      } else if (e.key === "ArrowRight") {
        const idx = data.cards.findIndex((c) => c.id === selectedCard.id);
        if (idx !== -1) setSelectedCard(data.cards[(idx + 1) % data.cards.length]);
      } else if (e.key === "ArrowLeft") {
        const idx = data.cards.findIndex((c) => c.id === selectedCard.id);
        if (idx !== -1) {
          setSelectedCard(
            data.cards[(idx - 1 + data.cards.length) % data.cards.length]
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [data.cards, selectedCard]);

  const stepModal = (dir: -1 | 1) => {
    if (!selectedCard) return;
    const idx = data.cards.findIndex((c) => c.id === selectedCard.id);
    const nextIdx = (idx + dir + data.cards.length) % data.cards.length;
    setSelectedCard(data.cards[nextIdx]);
  };

  // Duplicate cards for seamless infinite marquee
  const marqueeCards = [...data.cards, ...data.cards];

  return (
    <section
      aria-labelledby="service-field-gallery-heading"
      className="w-full overflow-hidden bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Header + Top-Right Slide Controls */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[720px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              {data.eyebrow}
            </p>
            <h2
              id="service-field-gallery-heading"
              className="mt-2 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.title}
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 1st Slider: Large Featured Images with Next-Slide Peek (Right to Left) */}
        <div
          className="relative mt-8 overflow-hidden rounded-2xl"
          onMouseEnter={() => setIsPausedTop(true)}
          onMouseLeave={() => setIsPausedTop(false)}
        >
          <div
            className="flex gap-4 transition-transform duration-700 ease-out sm:gap-5"
            style={{
              transform: `translateX(calc(-${activeSlide} * (88% + 1.25rem)))`,
            }}
          >
            {data.featuredSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="relative min-h-[320px] w-[88%] shrink-0 overflow-hidden rounded-2xl bg-[#0B0D11] sm:min-h-[410px] lg:min-h-[470px]"
              >
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 90vw, 88vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-transparent"
                />
                <div className="absolute right-6 bottom-6 left-6 z-10 max-w-[600px] sm:right-8 sm:bottom-8 sm:left-8">
                  <span className="inline-flex items-center rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    {slide.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.6] text-white/80 sm:text-sm">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom-Right Dots inside visible area */}
          <div
            role="tablist"
            aria-label="Select featured slide"
            className="mt-4 flex items-center justify-end gap-2 pr-1"
          >
            {data.featuredSlides.map((slide, idx) => (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={idx === activeSlide}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? "w-6 bg-primary"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2nd Slider: Infinite Auto-Scrolling Cards (Right to Left, Pause on Hover) */}
      <div className="group/marquee relative mt-8 w-full overflow-hidden">
        <div className="flex w-max animate-[wick-marquee_32s_linear_infinite] gap-5 px-6 group-hover/marquee:[animation-play-state:paused] lg:px-10">
          {marqueeCards.map((card, idx) => (
            <button
              key={`${card.id}-${idx}`}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="group/card flex w-[270px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left shadow-[0_6px_18px_rgba(16,24,40,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_12px_26px_rgba(16,24,40,0.1)] sm:w-[310px]"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100 sm:h-48">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="310px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-105"
                />
              </div>

              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-[#111827]">
                    {card.title}
                  </h4>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    {card.subtitle}
                  </p>
                </div>

                <span className="shrink-0 rounded-[4px] bg-[#FEF2F2] px-2 py-1 text-[10px] font-bold text-primary">
                  Click to Zoom
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Keyframe Animation for Smooth Marquee */}
      <style jsx>{`
        @keyframes wick-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Lightbox Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative w-full max-w-[1000px] overflow-hidden rounded-2xl border border-white/15 bg-[#0D0F14] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedCard.imageSrc}
                alt={selectedCard.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />

              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <X className="h-5 w-5" />
              </button>

              {data.cards.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => stepModal(-1)}
                    className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => stepModal(1)}
                    className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3
                id="service-gallery-modal-title"
                className="text-lg font-extrabold text-white sm:text-xl"
              >
                {selectedCard.title}
              </h3>
              <p className="mt-1 text-sm text-white/75">
                {selectedCard.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}