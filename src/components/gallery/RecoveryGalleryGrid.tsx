"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Grid2X2,
  Radio,
  ShieldCheck,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  galleryOperationsData,
  type GalleryOperationCategory,
  type GalleryOperationItem,
  type GalleryOperationsData,
} from "@/data/galleryOperations";

const categoryIcons: Record<GalleryOperationCategory, LucideIcon> = {
  "All Images": Grid2X2,
  "Breakdown Recovery": Wrench,
  "Vehicle Transportation": Truck,
  "Tow Truck Service": ShieldCheck,
  "Recovery Fleet": Radio,
};

export interface RecoveryGalleryGridProps {
  data?: GalleryOperationsData;
}

export default function RecoveryGalleryGrid({
  data = galleryOperationsData,
}: RecoveryGalleryGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryOperationCategory>("All Images");
  const [selectedItem, setSelectedItem] =
    useState<GalleryOperationItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All Images") return data.items;
    return data.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, data.items]);

  const featuredItem =
    activeCategory === "All Images"
      ? filteredItems.find((i) => i.variant === "featured")
      : undefined;
  const tallItem =
    activeCategory === "All Images"
      ? filteredItems.find((i) => i.variant === "tall")
      : undefined;
  const bannerItem =
    activeCategory === "All Images"
      ? filteredItems.find((i) => i.variant === "banner")
      : undefined;
  const standardItems =
    activeCategory === "All Images"
      ? filteredItems.filter((i) => i.variant === "standard")
      : filteredItems;

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          setSelectedItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          setSelectedItem(
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, filteredItems]);

  const stepLightbox = (direction: -1 | 1) => {
    if (!selectedItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
    const nextIdx = (idx + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  return (
    <section
      id="gallery-grid"
      aria-label="Recovery operation photographs"
      className="w-full bg-[#F6F8FB] px-6 py-10 lg:px-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {data.categories.map((category) => {
              const Icon = categoryIcons[category];
              const isActive = activeCategory === category;
              const label =
                category === "All Images" ? data.totalCountLabel : category;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-[0_8px_20px_rgba(230,26,36,0.28)]"
                      : "border-slate-200 bg-white text-[#1E293B] hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-medium text-[#475467]">
            <Eye aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
            <span>{data.hintText}</span>
          </p>
        </div>

        {/* Asymmetric Editorial Mosaic (All Images) */}
        {activeCategory === "All Images" ? (
          <div className="mt-8 space-y-6">
            {/* Row 1: Featured Left (7 cols) + Tall Right (5 cols) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {featuredItem && (
                <GalleryCard
                  item={featuredItem}
                  onSelect={setSelectedItem}
                  className="min-h-[340px] sm:min-h-[400px] lg:col-span-7 lg:min-h-[460px]"
                />
              )}
              {tallItem && (
                <GalleryCard
                  item={tallItem}
                  onSelect={setSelectedItem}
                  className="min-h-[340px] sm:min-h-[400px] lg:col-span-5 lg:min-h-[460px]"
                />
              )}
            </div>

            {/* Row 2: 3 Equal Cards */}
            {standardItems.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {standardItems.map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onSelect={setSelectedItem}
                    className="min-h-[290px] sm:min-h-[320px]"
                  />
                ))}
              </div>
            )}

            {/* Row 3: Full-Width Dispatch Banner Card */}
            {bannerItem && (
              <GalleryCard
                item={bannerItem}
                onSelect={setSelectedItem}
                className="min-h-[320px] sm:min-h-[360px]"
              />
            )}
          </div>
        ) : (
          /* Filtered 3-Column Grid */
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                onSelect={setSelectedItem}
                className="min-h-[300px] sm:min-h-[340px]"
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-[1080px] overflow-hidden rounded-2xl border border-white/15 bg-[#0D0F14] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <X className="h-5 w-5" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() => stepLightbox(-1)}
                    className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() => stepLightbox(1)}
                    className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-primary hover:bg-primary"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end">
              <div>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-[4px] bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <h3
                  id="lightbox-title"
                  className="mt-3 text-xl font-extrabold text-white sm:text-2xl"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-1.5 max-w-[720px] text-sm text-white/75">
                  {selectedItem.subtitle}
                </p>
              </div>

              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                {selectedItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface GalleryCardProps {
  item: GalleryOperationItem;
  onSelect: (item: GalleryOperationItem) => void;
  className?: string;
}

function GalleryCard({ item, onSelect, className = "" }: GalleryCardProps) {
  const isBanner = item.variant === "banner";

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0D0F14] text-left shadow-[0_10px_28px_rgba(16,24,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_18px_38px_rgba(16,24,40,0.16)] ${className}`}
    >
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />

      {/* Gradient Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25"
      />

      {/* Top Badges */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 p-5 sm:p-6">
        {item.badges.map((badge, idx) => (
          <span
            key={badge}
            className={`rounded-[4px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
              idx === 0
                ? "bg-primary text-white"
                : "border border-white/20 bg-black/65 text-white backdrop-blur-xs"
            }`}
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-5 pt-12 sm:p-6">
        {isBanner && (
          <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-primary">
            FLEET READINESS LEVEL 1
          </p>
        )}

        <h3
          className={`font-extrabold leading-tight tracking-[-0.02em] text-white ${
            item.variant === "featured" || isBanner
              ? "text-2xl sm:text-3xl"
              : "text-lg sm:text-xl"
          }`}
        >
          {item.title}
        </h3>

        <p
          className={`mt-2 leading-relaxed text-white/80 ${
            isBanner ? "max-w-[680px] text-sm" : "text-xs sm:text-[13.5px]"
          }`}
        >
          {item.subtitle}
        </p>

        {item.metadata && item.metadata.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-semibold text-white/85">
            {item.metadata.map((meta, idx) => (
              <span key={meta} className="inline-flex items-center gap-1.5">
                {idx === 0 ? (
                  <Clock className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                )}
                <span>{meta}</span>
              </span>
            ))}
          </div>
        )}

        {item.footerNote && (
          <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.12em] text-primary">
            {item.footerNote}
          </p>
        )}

        {item.pills && item.pills.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {item.pills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/70 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>{pill}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}