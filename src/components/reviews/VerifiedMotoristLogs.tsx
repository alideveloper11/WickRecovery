"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RefreshCw, Star } from "lucide-react";
import {
  verifiedMotoristLogsData,
  type ReviewCategory,
  type VerifiedMotoristLogsData,
} from "@/data/verifiedMotoristLogs";

export interface VerifiedMotoristLogsProps {
  data?: VerifiedMotoristLogsData;
  initialVisibleCount?: number;
}

export default function VerifiedMotoristLogs({
  data = verifiedMotoristLogsData,
  initialVisibleCount = 6,
}: VerifiedMotoristLogsProps) {
  const [activeCategory, setActiveCategory] = useState<ReviewCategory>(
    data.categories[0]
  );
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const filteredReviews = useMemo(() => {
    if (activeCategory === "All Reviews (480+)") {
      return data.reviews;
    }
    return data.reviews.filter((review) => review.category === activeCategory);
  }, [activeCategory, data.reviews]);

  const displayedReviews = filteredReviews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredReviews.length;

  const handleCategoryChange = (category: ReviewCategory) => {
    setActiveCategory(category);
    setVisibleCount(initialVisibleCount);
  };

  return (
    <section
      id="reviews-list"
      aria-labelledby="verified-motorist-logs-heading"
      className="w-full bg-[#F6F8FB] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[760px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="verified-motorist-logs-heading"
            className="mt-2.5 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.heading}
          </h2>

          <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter reviews by incident category"
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          {data.categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-[6px] border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                  isActive
                    ? "border-primary bg-primary text-white shadow-[0_6px_16px_rgba(230,26,36,0.25)]"
                    : "border-slate-200 bg-white text-[#1E293B] hover:border-primary/40 hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Reviews Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {displayedReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_18px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_28px_rgba(16,24,40,0.07)] sm:p-7"
            >
              <div>
                {/* Top Row: Author + Location */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-bold leading-snug text-[#111827] sm:text-base">
                    {review.author}
                  </h3>
                  <span className="shrink-0 text-right text-[11px] font-medium text-[#64748B]">
                    {review.location}
                  </span>
                </div>

                {/* Rating Row: Stars + Category Label */}
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div
                    aria-label={`${review.rating} out of 5 stars`}
                    className="flex items-center gap-0.5 text-primary"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        fill={idx < review.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#B41920] sm:text-[10.5px]">
                    {review.categoryLabel}
                  </span>
                </div>

                {/* Quote */}
                <p className="mt-5 text-[13.5px] leading-[1.7] text-[#334155] sm:text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Footer Row: Verified Callout + Date */}
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[11.5px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-[#1E293B]">
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>Verified Callout {review.calloutId}</span>
                </span>
                <span className="shrink-0 text-[#475467]">
                  {review.timeAgo}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {displayedReviews.length === 0 && (
          <div className="mt-8 rounded-xl border border-slate-200/80 bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#475467]">
              No verified logs found in this category yet.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {(hasMore || data.reviews.length > 0) && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-slate-200 bg-white px-6 text-sm font-semibold text-[#111827] shadow-[0_2px_8px_rgba(16,24,40,0.04)] transition-colors duration-200 hover:border-primary/40 hover:text-primary"
            >
              <RefreshCw
                aria-hidden="true"
                className="h-3.5 w-3.5 text-primary"
              />
              <span>{data.loadMoreLabel}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}