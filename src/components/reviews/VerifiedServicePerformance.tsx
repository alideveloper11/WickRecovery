import {
  Asterisk,
  CheckCircle2,
  ClipboardCheck,
  Info,
  Star,
} from "lucide-react";
import {
  verifiedServicePerformanceData,
  type VerifiedServicePerformanceData,
} from "@/data/verifiedServicePerformance";

export interface VerifiedServicePerformanceProps {
  data?: VerifiedServicePerformanceData;
}

export default function VerifiedServicePerformance({
  data = verifiedServicePerformanceData,
}: VerifiedServicePerformanceProps) {
  const { aggregate, distribution, metrics } = data;

  return (
    <section
      aria-labelledby="verified-performance-heading"
      className="w-full bg-[#F6F8FB] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[760px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="verified-performance-heading"
            className="mt-2.5 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.heading}
          </h2>

          <p className="mt-3 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Column Registry Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {/* Card 1: Aggregate Score */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(16,24,40,0.04)] sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#667085]">
                  {aggregate.label}
                </span>
                <span className="rounded-[4px] bg-[#FEF2F2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-primary">
                  {aggregate.badge}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-[clamp(3rem,5vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em] text-[#111827]">
                  {aggregate.score}
                </span>
                <span className="text-base font-semibold text-[#667085]">
                  {aggregate.scale}
                </span>
              </div>

              <div
                aria-label={`${aggregate.starCount} out of 5 stars`}
                className="mt-3 flex items-center gap-1 text-primary"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill={idx < aggregate.starCount ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <h3 className="mt-5 text-[15px] font-bold leading-snug text-[#111827]">
                {aggregate.summaryTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-[1.65] text-[#475467] sm:text-[13px]">
                {aggregate.summaryDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-semibold text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-primary"
                />
                <span>{aggregate.leftFooter}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Asterisk
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-primary"
                />
                <span>{aggregate.rightFooter}</span>
              </span>
            </div>
          </article>

          {/* Card 2: Star Distribution */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(16,24,40,0.04)] sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#667085]">
                  {distribution.label}
                </span>
                <span className="text-xs font-semibold text-[#667085]">
                  {distribution.totalLabel}
                </span>
              </div>

              <ul className="mt-6 space-y-3.5">
                {distribution.rows.map((row) => (
                  <li
                    key={row.stars}
                    className="grid grid-cols-[44px_1fr_36px] items-center gap-3 text-xs font-semibold"
                  >
                    <span className="text-[#334155]">{row.stars} Star</span>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>

                    <span className="text-right font-bold text-[#111827]">
                      {row.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-start gap-2.5 border-t border-slate-100 pt-4 text-xs leading-[1.55] text-[#475467]">
              <Info
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              />
              <span>{distribution.notice}</span>
            </div>
          </article>

          {/* Card 3: Category Metrics */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(16,24,40,0.04)] sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#667085]">
                  {metrics.label}
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-primary">
                  {metrics.periodLabel}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {metrics.rows.map((row) => {
                  const widthPct = Math.min(
                    100,
                    Math.max(0, (row.score / row.maxScore) * 100)
                  );

                  return (
                    <li key={row.id}>
                      <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
                        <span className="font-semibold text-[#111827]">
                          {row.label}
                        </span>
                        <span className="shrink-0 font-bold text-primary">
                          {row.score.toFixed(1)} / {row.maxScore.toFixed(1)}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-semibold">
              <span className="text-[#334155]">{metrics.footerLabel}</span>
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.08em] text-primary">
                <ClipboardCheck aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{metrics.statusLabel}</span>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}