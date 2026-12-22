"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import {
  recoveryGalleryData,
  type RecoveryGalleryItem,
} from "@/data/recoveryGallery";

interface RecoveryGalleryProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: RecoveryGalleryItem[];
  speedSeconds?: number;
}

function GalleryCard({
  item,
  onSelect,
}: {
  item: RecoveryGalleryItem;
  onSelect: (item: RecoveryGalleryItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group flex w-[290px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left shadow-[0_4px_18px_rgba(16,24,40,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(16,24,40,0.1)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:w-[320px] lg:w-[340px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 639px) 290px, (max-width: 1023px) 320px, 340px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex w-full items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-bold text-[#111827]">
            {item.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-[#667085]">
            {item.subtitle}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-foreground">
          <ZoomIn aria-hidden="true" className="h-3 w-3" />
          <span>{item.zoomLabel ?? "Click to Zoom"}</span>
        </span>
      </div>
    </button>
  );
}

export default function RecoveryGallery({
  eyebrow = "FIELD OPERATIONS",
  heading = "Our Recovery Work",
  subtitle = "A glimpse into our daily roadside assistance, specialized tilt-tray operations, and prestige car transport.",
  ctaLabel = "View our Gallery",
  ctaHref = "/gallery",
  items = recoveryGalleryData,
  speedSeconds = 32,
}: RecoveryGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<RecoveryGalleryItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      aria-labelledby="recovery-gallery-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="recovery-gallery-heading"
              className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-[6px] bg-secondary px-5 text-sm font-semibold text-foreground transition-colors hover:bg-primary"
          >
            <span>{ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Right-to-left infinite auto-scroller — pauses on hover */}
        <div className="relative mt-8 overflow-hidden">
          <div
            className="gallery-marquee flex w-max py-1"
            style={
              {
                "--gallery-duration": `${speedSeconds}s`,
              } as React.CSSProperties
            }
          >
            <div className="flex shrink-0 gap-5 pr-5">
              {items.map((item) => (
                <GalleryCard
                  key={`first-${item.id}`}
                  item={item}
                  onSelect={setSelectedItem}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
              {items.map((item) => (
                <GalleryCard
                  key={`second-${item.id}`}
                  item={item}
                  onSelect={setSelectedItem}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox modal on Click to Zoom */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/85 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[920px] overflow-hidden rounded-2xl border border-white/15 bg-[#101217] text-foreground shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-secondary">
              <Image
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 920px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-secondary/85 text-foreground ring-1 ring-white/20 transition-colors hover:bg-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold">{selectedItem.title}</h3>
                <p className="text-sm text-foreground/75">
                  {selectedItem.subtitle}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Press Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}