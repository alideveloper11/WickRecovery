"use client";

import { BadgeCheck, Star } from "lucide-react";
import {
  customerReviewsData,
  type CustomerReviewItem,
} from "@/data/customerReviews";

interface CustomerReviewsProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  ratingValue?: string;
  ratingCaption?: string;
  reviews?: CustomerReviewItem[];
  speedSeconds?: number;
}

function ReviewCard({ review }: { review: CustomerReviewItem }) {
  const starCount = Math.max(0, Math.min(5, Math.round(review.rating)));

  return (
    <article className="flex w-[320px] shrink-0 flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_18px_rgba(16,24,40,0.05)] sm:w-[370px] lg:w-[400px]">
      <div>
        {/* Header: Initials avatar + reviewer metadata */}
        <div className="flex items-center gap-3.5">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold tracking-wide text-foreground"
            style={{ backgroundColor: review.avatarBg }}
          >
            {review.initials}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-bold text-[#111827]">
              {review.name}
            </h3>
            <p className="truncate text-xs text-[#667085]">
              {review.timeAgo} · {review.serviceTag}
            </p>
          </div>
        </div>

        {/* Stars */}
        <div
          aria-label={`${starCount} out of 5 stars`}
          className="mt-4 flex items-center gap-1 text-[#F59E0B]"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4 w-4"
              fill={idx < starCount ? "currentColor" : "none"}
              strokeWidth={1.8}
            />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="mt-3.5 text-sm leading-[1.68] text-[#475467]">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      {/* Footer badge */}
      <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-[#667085]">
        <BadgeCheck
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-emerald-600"
          strokeWidth={2.2}
        />
        <span>{review.verifiedLabel ?? "Verified Customer"}</span>
      </div>
    </article>
  );
}

function GoogleBadgeMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-9.77z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.21v3.1C3.18 21.3 7.26 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.21A11.97 11.97 0 0 0 0 12c0 1.93.46 3.76 1.21 5.38l4.07-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.26 0 3.18 2.7 1.21 6.62l4.07 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}

export default function CustomerReviews({
  eyebrow = "FEEDBACK & REPUTATION",
  heading = "What Our Customers Say",
  subtitle = "Verified reviews from stranded motorists and commercial transport clients.",
  ratingValue = "5.0",
  ratingCaption = "RATED 5.0 BY ROADSIDE CLIENTS",
  reviews = customerReviewsData,
  speedSeconds = 34,
}: CustomerReviewsProps) {
  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-2xl border border-slate-200/80 bg-[#EEF1F6] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
          {/* Top header + Google rating summary */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
                {eyebrow}
              </p>
              <h2
                id="customer-reviews-heading"
                className="mt-2 text-[clamp(1.85rem,3.5vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
              >
                {heading}
              </h2>
              <p className="mt-2 text-sm text-[#475467] sm:text-base">
                {subtitle}
              </p>
            </div>

            <div className="flex w-fit items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
              <GoogleBadgeMark />
              <div>
                <div className="flex items-center gap-2">
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-0.5 text-[#F59E0B]"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5"
                        fill="currentColor"
                        strokeWidth={1.8}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-extrabold text-[#111827]">
                    {ratingValue}
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#667085]">
                  {ratingCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Right-to-left infinite auto-scroller — pauses on hover */}
          <div className="relative mt-8 overflow-hidden">
            <div
              className="reviews-marquee flex w-max gap-5 py-1"
              style={
                {
                  "--reviews-duration": `${speedSeconds}s`,
                } as React.CSSProperties
              }
            >
              {reviews.map((review) => (
                <ReviewCard key={`first-${review.id}`} review={review} />
              ))}
              {reviews.map((review) => (
                <div key={`second-${review.id}`} aria-hidden="true">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}