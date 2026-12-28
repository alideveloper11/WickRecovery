import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import type { LatestInsightsData } from "@/data/blogData";

export interface LatestInsightsSectionProps {
  data: LatestInsightsData;
}

export default function LatestInsightsSection({
  data,
}: LatestInsightsSectionProps) {
  const ctaLabel = data.ctaLabel ?? "Read Article";

  return (
    <section
      aria-labelledby="latest-insights-heading"
      className="w-full bg-white px-4 py-10 sm:px-6 lg:px-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-[2px] bg-primary"
              />
              <span>{data.eyebrow}</span>
            </p>
            <h2
              id="latest-insights-heading"
              className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.title}
            </h2>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475467] sm:text-sm">
            <CheckCircle2
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary"
            />
            <span>{data.badgeText}</span>
          </p>
        </div>

        {/* Responsive 3-Column Card Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {data.articles.map((article) => {
            const href = `/blogs/${article.slug}`;
            const badgeToneClass =
              article.categoryTone === "red"
                ? "bg-primary text-white"
                : "bg-[#0B0D11]/90 text-white";

            return (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_4px_18px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_14px_30px_rgba(16,24,40,0.08)]"
              >
                {/* Media */}
                <Link
                  href={href}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0D0F14]"
                >
                  <Image
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <span
                    className={`absolute top-3 left-3 z-10 rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-xs ${badgeToneClass}`}
                  >
                    {article.category}
                  </span>
                </Link>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Date & Read Time Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-medium text-[#64748B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>{article.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold leading-snug text-[#111827] transition-colors duration-200 group-hover:text-primary sm:text-lg">
                      <Link href={href}>{article.title}</Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-[1.68] text-[#475467] sm:text-[13.5px]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-1">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] transition-colors duration-200 group-hover:text-primary sm:text-[13px]"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}