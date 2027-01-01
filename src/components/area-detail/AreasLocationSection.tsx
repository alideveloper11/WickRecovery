"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import {
  coverageAreasData,
  type CoverageAreaItem,
} from "@/data/coverageAreas";
import type { AreaLocationMapData } from "@/data/areaDetailData";

export interface AreaDetailLocationSectionProps {
  areaSlug: string;
  areaName: string;
  locationMap?: AreaLocationMapData;
  areas?: CoverageAreaItem[];
}

export default function AreasLocationSection({
  areaSlug,
  areaName,
  locationMap,
  areas = coverageAreasData,
}: AreaDetailLocationSectionProps) {
  const otherAreas = useMemo(
    () =>
      areas.filter(
        (item) =>
          item.id !== areaSlug &&
          !item.href.endsWith(`/areas/${areaSlug}`)
      ),
    [areas, areaSlug]
  );

  const heading = locationMap?.heading ?? `${areaName} Map and Other Areas`;
  const eyebrow = locationMap?.eyebrow ?? "LOCATION";
  const mapEyebrow = locationMap?.mapEyebrow ?? "AREA MAP";
  const mapTitle = locationMap?.mapTitle ?? areaName;
  const mapSubtitle = locationMap?.mapSubtitle ?? `${areaName}, UK`;
  const mapQuery = locationMap?.mapQuery ?? `${areaName}, UK`;

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  const openMapsUrl =
    locationMap?.openMapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      mapQuery
    )}`;

  const otherEyebrow = locationMap?.otherEyebrow ?? "OTHER AREAS";
  const otherTitle = locationMap?.otherTitle ?? "Find another location";
  const otherSubtitle =
    locationMap?.otherSubtitle ??
    "Browse our other area pages to find recovery and towing support for your location.";
  const viewAllLabel = locationMap?.viewAllLabel ?? "View All Areas";
  const viewAllHref = locationMap?.viewAllHref ?? "/areas";

  return (
    <section
      id="area-location-map"
      aria-labelledby="area-location-heading"
      className="relative w-full bg-[#070709] py-16 text-white lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
            <span>{eyebrow}</span>
          </p>
          <h2
            id="area-location-heading"
            className="mt-3 text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-white"
          >
            {heading}
          </h2>
        </div>

        {/* 2-Column Split Grid: Active Area Map (Left) + Other Areas (Right) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Card: Active Area Header + Dynamic Embedded Map */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:col-span-7">
            <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <MapPin
                    aria-hidden="true"
                    className="h-5 w-5"
                    strokeWidth={2.2}
                  />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    {mapEyebrow}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-white sm:text-xl">
                    {mapTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/65 sm:text-sm">
                    {mapSubtitle}
                  </p>
                </div>
              </div>

              <a
                href={openMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-fit shrink-0 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary sm:text-sm"
              >
                <span>Open Maps</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative min-h-[340px] w-full flex-1 bg-[#0b0d11] sm:min-h-[420px]">
              <iframe
                key={areaSlug}
                title={`${mapTitle} Map`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 brightness-95 contrast-105 sm:min-h-[420px]"
              />
            </div>
          </div>

          {/* Right Card: Scrollable Other Areas From coverageAreasData */}
          <aside
            aria-labelledby="other-recovery-areas-heading"
            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[#111318] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6 lg:col-span-5"
          >
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                {otherEyebrow}
              </p>
              <h3
                id="other-recovery-areas-heading"
                className="mt-1.5 text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl"
              >
                {otherTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {otherSubtitle}
              </p>
            </div>

            <ul
              aria-label="Other recovery areas"
              tabIndex={0}
              className="mb-6 grid max-h-80 auto-rows-max grid-cols-1 gap-3 overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#0b0d11]/80 p-2.5 [scrollbar-gutter:stable] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-[440px]:grid-cols-2 sm:max-h-[22rem]"
            >
              {otherAreas.map((area) => (
                <li key={area.id} className="min-w-0">
                  <Link
                    href={area.href}
                    className="group flex h-full min-h-20 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                        Recovery Area
                      </span>
                      <span className="mt-1 block break-words text-sm font-bold leading-5 text-white">
                        {area.region}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={viewAllHref}
              className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(230,26,36,0.3)] transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>{viewAllLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}