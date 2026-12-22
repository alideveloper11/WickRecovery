"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  GitFork,
  MapPin,
  Search,
} from "lucide-react";
import {
  coverageAreasData,
  type CoverageAreaItem,
} from "@/data/coverageAreas";

interface CoverageAreasProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  searchPlaceholder?: string;
  ctaLabel?: string;
  ctaHref?: string;
  areas?: CoverageAreaItem[];
}

export default function CoverageAreas({
  eyebrow = "OPERATIONAL NETWORK",
  heading = "Find Vehicle Recovery in Your Area",
  subtitle = "Explore our key strategic operational hubs, primary motorway emergency corridors, and regional coverage zones.",
  searchPlaceholder = "Search postcodes, towns or corridors (e.g. M25, Surrey, Kent)...",
  ctaLabel = "View all Areas",
  ctaHref = "/areas",
  areas = coverageAreasData,
}: CoverageAreasProps) {
  const [query, setQuery] = useState("");
  const [checkedStatus, setCheckedStatus] = useState<"idle" | "covered" | "filtered">("idle");

  const filteredAreas = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return areas;

    return areas.filter((area) => {
      const haystack = [
        area.region,
        area.description,
        area.eta,
        ...area.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [areas, query]);

  const handleCheckArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setCheckedStatus("covered");
      return;
    }
    setCheckedStatus(filteredAreas.length > 0 ? "covered" : "filtered");
  };

  const displayedAreas =
    checkedStatus === "filtered" && filteredAreas.length === 0
      ? areas
      : filteredAreas;

  return (
    <section
      aria-labelledby="coverage-areas-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-10 shadow-[0_4px_20px_rgba(16,24,40,0.04)] sm:px-8 lg:px-10 lg:py-12">
          {/* Header */}
          <div className="max-w-[740px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="coverage-areas-heading"
              className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Search & Actions Bar */}
          <div className="mt-7 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            <form
              onSubmit={handleCheckArea}
              className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1 max-w-[540px]">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (checkedStatus !== "idle") setCheckedStatus("idle");
                  }}
                  placeholder={searchPlaceholder}
                  aria-label="Search postcodes, towns or corridors"
                  className="h-11 w-full rounded-[6px] bg-[#E2E8F566] border border-slate-300 pr-4 pl-10 text-sm text-[#111827] placeholder:text-[#98A2B3] focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#15803D] px-5 text-sm font-semibold text-foreground transition-colors hover:bg-[#166534]"
              >
                <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
                <span>
                  {checkedStatus === "filtered"
                    ? "Showing All Hubs"
                    : "Search Area is Covered!"}
                </span>
              </button>
            </form>

            <Link
              href={ctaHref}
              className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#0B0B0D] px-5 text-sm font-semibold text-foreground transition-colors hover:bg-primary"
            >
              <span>{ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Zone Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedAreas.map((area) => {
              const Icon = area.icon === "corridor" ? GitFork : MapPin;

              return (
                <article
                  key={area.id}
                  className="flex min-h-[196px] flex-col justify-between rounded-xl border border-dashed border-slate-300 bg-[#E2E8F566] p-6 transition-all duration-200 hover:border-primary/60 hover:bg-white hover:shadow-[0_8px_22px_rgba(16,24,40,0.06)]"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-primary"
                        strokeWidth={2.2}
                      />
                      <h3 className="text-lg font-bold text-[#111827]">
                        {area.region}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-[1.6] text-[#475467]">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                      {area.eta}
                    </span>

                    <Link
                      href={area.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] transition-colors hover:text-primary"
                    >
                      <span>Check Units</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}