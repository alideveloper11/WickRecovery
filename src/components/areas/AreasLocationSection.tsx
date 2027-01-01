"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

export interface AreaLocationItem {
  id: string;
  label?: string;
  name: string;
  href: string;
}

export interface AreasLocationSectionProps {
  eyebrow?: string;
  heading?: string;
  locationEyebrow?: string;
  locationTitle?: string;
  locationAddress?: string;
  mapEmbedUrl?: string;
  openMapsUrl?: string;
  coverageEyebrow?: string;
  coverageTitle?: string;
  coverageSubtitle?: string;
  areas?: AreaLocationItem[];
  viewAllLabel?: string;
  viewAllHref?: string;
}

export const COVERAGE_AREA_ITEMS: AreaLocationItem[] = [
  { id: "grays", label: "Recovery Area", name: "Grays", href: "/areas/grays" },
  { id: "rainham", label: "Recovery Area", name: "Rainham", href: "/areas/rainham" },
  { id: "barking", label: "Recovery Area", name: "Barking", href: "/areas/barking" },
  { id: "degenham", label: "Recovery Area", name: "Degenham", href: "/areas/degenham" },
  { id: "ilford", label: "Recovery Area", name: "Ilford", href: "/areas/ilford" },
  { id: "romford", label: "Recovery Area", name: "Romford", href: "/areas/romford" },
  { id: "canary-wharf", label: "Recovery Area", name: "Canary Wharf", href: "/areas/canary-wharf" },
  { id: "mile-end", label: "Recovery Area", name: "Mile End", href: "/areas/mile-end" },
  { id: "white-chapel", label: "Recovery Area", name: "White Chapel", href: "/areas/white-chapel" },
  { id: "hedley-avenue", label: "Recovery Area", name: "Hedley Avenue", href: "/areas/east-london" },
  { id: "dartford", label: "Recovery Area", name: "Dartford", href: "/areas/dartford" },
  { id: "erith", label: "Recovery Area", name: "Erith", href: "/areas/erith" },
  { id: "bexleyheath", label: "Recovery Area", name: "Bexleyheath", href: "/areas/bexleyheath" },
  { id: "gravesend", label: "Recovery Area", name: "Gravesend", href: "/areas/gravesend" },
  { id: "tilbury", label: "Recovery Area", name: "Tilbury", href: "/areas/tilbury" },
  {
    id: "stanford-le-hope",
    label: "Recovery Area",
    name: "Stanford-le-Hope",
    href: "/areas/stanford-le-hope",
  },
  {
    id: "canvey-island",
    label: "Recovery Area",
    name: "Canvey Island",
    href: "/areas/canvey-island",
  },
  {
    id: "south-benfleet",
    label: "Recovery Area",
    name: "South Benfleet",
    href: "/areas/south-benfleet",
  },
  { id: "basildon", label: "Recovery Area", name: "Basildon", href: "/areas/basildon" },
  { id: "upminster", label: "Recovery Area", name: "Upminster", href: "/areas/upminster" },
  {
    id: "chadwell-heath",
    label: "Recovery Area",
    name: "Chadwell Heath",
    href: "/areas/chadwell-heath",
  },
  { id: "chigwell", label: "Recovery Area", name: "Chigwell", href: "/areas/chigwell" },
  { id: "woodford", label: "Recovery Area", name: "Woodford", href: "/areas/woodford" },
  { id: "chingford", label: "Recovery Area", name: "Chingford", href: "/areas/chingford" },
  {
    id: "walthamstow",
    label: "Recovery Area",
    name: "Walthamstow",
    href: "/areas/walthamstow",
  },
  { id: "tottenham", label: "Recovery Area", name: "Tottenham", href: "/areas/tottenham" },
  { id: "stratford", label: "Recovery Area", name: "Stratford", href: "/areas/stratford" },
  { id: "hackney", label: "Recovery Area", name: "Hackney", href: "/areas/hackney" },
  { id: "charlton", label: "Recovery Area", name: "Charlton", href: "/areas/charlton" },
  { id: "greenwich", label: "Recovery Area", name: "Greenwich", href: "/areas/greenwich" },
];

export default function AreasLocationSection({
  eyebrow = "LOCATION",
  heading = "Our Location & Areas We Cover",
  locationEyebrow = "OUR LOCATION",
  locationTitle = "Wick Recovery, Grays",
  locationAddress = "Unit 1D Hedley Avenue, Grays, RM20 4EL",
  mapEmbedUrl = "https://www.google.com/maps?q=Unit+1D+Hedley+Avenue,+Grays,+RM20+4EL,+UK&output=embed",
  openMapsUrl = "https://www.google.com/maps/search/?api=1&query=Unit+1D+Hedley+Avenue,+Grays,+RM20+4EL,+UK",
  coverageEyebrow = "OUR COVERAGE",
  coverageTitle = "Find recovery near you",
  coverageSubtitle = "Browse our local area pages to find recovery and towing support for your location.",
  areas = COVERAGE_AREA_ITEMS,
  viewAllLabel = "View All Areas",
  viewAllHref = "#coverage-directory",
}: AreasLocationSectionProps) {
  return (
    <section
      id="location-coverage"
      aria-labelledby="location-coverage-heading"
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
            id="location-coverage-heading"
            className="mt-3 text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-white"
          >
            {heading}
          </h2>
        </div>

        {/* 2-Column Split Grid: Map (Left) + Scrollable Areas List (Right) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Card: Location Details + Embedded Map */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:col-span-7">
            <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <MapPin aria-hidden="true" className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    {locationEyebrow}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-white sm:text-xl">
                    {locationTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/65 sm:text-sm">
                    {locationAddress}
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
                title={`${locationTitle} Map`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 brightness-95 contrast-105 sm:min-h-[420px]"
              />
            </div>
          </div>

          {/* Right Card: Scrollable Areas Grid */}
          <aside
            aria-labelledby="other-recovery-areas-heading"
            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[#111318] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6 lg:col-span-5"
          >
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                {coverageEyebrow}
              </p>
              <h3
                id="other-recovery-areas-heading"
                className="mt-1.5 text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl"
              >
                {coverageTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {coverageSubtitle}
              </p>
            </div>

            <ul
              aria-label="All recovery areas"
              tabIndex={0}
              className="mb-6 grid max-h-80 auto-rows-max grid-cols-1 gap-3 overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#0b0d11]/80 p-2.5 [scrollbar-gutter:stable] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-[440px]:grid-cols-2 sm:max-h-[22rem]"
            >
              {areas.map((area) => (
                <li key={area.id} className="min-w-0">
                  <Link
                    href={area.href}
                    className="group flex h-full min-h-20 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="min-w-0 flex-1">
                      {area.label && (
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                          {area.label}
                        </span>
                      )}
                      <span className="mt-1 block break-words text-sm font-bold leading-5 text-white">
                        {area.name}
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