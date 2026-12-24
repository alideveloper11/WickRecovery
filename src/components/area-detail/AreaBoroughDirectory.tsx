"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type {
  AreaBoroughDirectoryData,
  AreaSectorTabKey,
} from "@/data/areaDetailData";

export interface AreaBoroughDirectoryProps {
  data: AreaBoroughDirectoryData;
  defaultTab?: AreaSectorTabKey;
}

export default function AreaBoroughDirectory({
  data,
  defaultTab = "all",
}: AreaBoroughDirectoryProps) {
  const [activeTab, setActiveTab] = useState<AreaSectorTabKey>(defaultTab);

  const visibleItems = useMemo(() => {
    if (activeTab === "all") return data.items;
    return data.items.filter((item) => item.tab === activeTab);
  }, [activeTab, data.items]);

  return (
    <section
      aria-labelledby="area-borough-directory-heading"
      className="w-full bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[780px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="area-borough-directory-heading"
            className="mt-2 text-[clamp(1.9rem,3.7vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* Sector Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter boroughs and sectors"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {data.tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            const count =
              tab.key === "all"
                ? data.items.length
                : data.items.filter((item) => item.tab === tab.key).length;

            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                  isActive
                    ? "border-[#0B0D11] bg-[#0B0D11] text-white shadow-xs"
                    : "border-slate-200/90 bg-[#F4F6F9] text-[#334155] hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {tab.label}
                {tab.key === "all" && !tab.label.includes("(")
                  ? ` (${count})`
                  : ""}
              </button>
            );
          })}
        </div>

        {/* 6-Column Responsive Borough Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {visibleItems.map((item) => {
            const content = (
              <>
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 text-primary transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={2.2}
                />
                <h3 className="mt-3 text-sm font-extrabold leading-snug text-[#111827] sm:text-[15px]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-[1.55] text-[#64748B]">
                  {item.sector}
                </p>
              </>
            );

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex min-h-[132px] flex-col justify-start rounded-xl border border-slate-200/85 bg-[#F9FAFC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(16,24,40,0.06)]"
                >
                  {content}
                </Link>
              );
            }

            return (
              <article
                key={item.id}
                className="group flex min-h-[132px] flex-col justify-start rounded-xl border border-slate-200/85 bg-[#F9FAFC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(16,24,40,0.06)]"
              >
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}