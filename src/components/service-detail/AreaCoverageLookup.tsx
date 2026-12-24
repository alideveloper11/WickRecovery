"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, MapPin } from "lucide-react";
import type {
  AreaCoverageLookupData,
  CoverageHubStatusTone,
} from "@/data/serviceDetailData";

const toneClasses: Record<CoverageHubStatusTone, string> = {
  emerald: "text-[#059669]",
  blue: "text-[#2563EB]",
  amber: "text-[#D97706]",
};

export interface AreaCoverageLookupProps {
  data: AreaCoverageLookupData;
}

export default function AreaCoverageLookup({ data }: AreaCoverageLookupProps) {
  const [query, setQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState(data.defaultStatusText);
  const [isSearched, setIsSearched] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setStatusMessage(data.defaultStatusText);
      setIsSearched(false);
      return;
    }

    const matchedHub = data.hubs.find((hub) =>
      hub.name.toLowerCase().includes(trimmed.toLowerCase())
    );

    setStatusMessage(
      matchedHub
        ? `${data.coveredStatusPrefix} — ${matchedHub.name} (${matchedHub.status})`
        : `${data.coveredStatusPrefix} — ${trimmed.toUpperCase()}`
    );
    setIsSearched(true);
  };

  return (
    <section
      aria-labelledby="area-coverage-lookup-heading"
      className="w-full bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header & Search Bar */}
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="area-coverage-lookup-heading"
            className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-[540px] flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_8px_24px_rgba(16,24,40,0.06)] focus-within:border-primary/50 sm:flex-row sm:items-center"
          >
            <label htmlFor="coverage-postcode-input" className="sr-only">
              {data.placeholder}
            </label>
            <input
              id="coverage-postcode-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={data.placeholder}
              className="h-11 min-w-0 flex-1 bg-transparent px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
            />
            <button
              type="submit"
              className="h-11 shrink-0 cursor-pointer rounded-lg bg-primary px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              {data.buttonLabel}
            </button>
          </form>

          {/* Status Pill */}
          <div className="mt-5 flex justify-center">
            <div
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white shadow-[0_6px_16px_rgba(5,150,105,0.28)] sm:text-[13px] ${
                isSearched ? "bg-[#047857]" : "bg-[#059669]"
              }`}
            >
              <Check aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              <span>{statusMessage}</span>
            </div>
          </div>
        </div>

        {/* 6-Column Hub Grid */}
        <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {data.hubs.map((hub) => {
            const cardInner = (
              <>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FEF2F2] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
                <p className="mt-3 text-sm font-bold leading-snug text-[#111827]">
                  {hub.name}
                </p>
                <p className={`mt-1 text-xs font-semibold ${toneClasses[hub.tone]}`}>
                  {hub.status}
                </p>
              </>
            );

            if (hub.href) {
              return (
                <Link
                  key={hub.id}
                  href={hub.href}
                  className="group flex flex-col items-center rounded-xl border border-slate-200/90 bg-white px-4 py-5 text-center shadow-[0_2px_10px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_22px_rgba(16,24,40,0.07)]"
                >
                  {cardInner}
                </Link>
              );
            }

            return (
              <div
                key={hub.id}
                className="group flex flex-col items-center rounded-xl border border-slate-200/90 bg-white px-4 py-5 text-center shadow-[0_2px_10px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_22px_rgba(16,24,40,0.07)]"
              >
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}