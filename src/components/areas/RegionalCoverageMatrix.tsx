import Image from "next/image";
import {
  coverageLegendData,
  type CoverageLegendItem,
  type LegendDotTone,
} from "@/data/regionalCoverageMatrix";

const dotToneClasses: Record<LegendDotTone, string> = {
  red: "bg-primary",
  dark: "bg-[#111827]",
  muted: "bg-[#94A3B8]",
};

export interface RegionalCoverageMatrixProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  legendItems?: CoverageLegendItem[];
  mapSrc?: string;
  mapAlt?: string;
  footerNote?: string;
}

export default function RegionalCoverageMatrix({
  eyebrow = "TECHNICAL TRANSIT MATRIX",
  heading = "Strategic Regional Coverage & Motorway Network",
  subtitle = "Our flatbed recovery trucks operate along key strategic arterial networks and orbital links to deliver reliable roadside assistance.",
  legendItems = coverageLegendData,
  mapSrc = "/images/areas/regional-coverage-map.jpg",
  mapAlt = "UK motorway and regional recovery coverage map with route pins across London, Midlands, South East, and South West",
  footerNote = "Live coverage spans M25, M1, M4, M40, M5, and surrounding A-road corridors.",
}: RegionalCoverageMatrixProps) {
  return (
    <section
      aria-labelledby="regional-coverage-heading"
      className="mx-auto w-full bg-white px-6 py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-[680px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="regional-coverage-heading"
              className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-[580px] text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Legend Pill */}
          {legendItems.length > 0 && (
            <ul
              aria-label="Map coverage legend"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 rounded-lg border border-slate-200/90 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(16,24,40,0.04)] lg:shrink-0"
            >
              {legendItems.map((item) => (
                <li
                  key={item.id}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827]"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotToneClasses[item.tone]}`}
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Responsive Map Container */}
        <div className="group relative mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8F9FB] shadow-[0_10px_30px_rgba(16,24,40,0.06)]">
          <div className="relative aspect-[16/9] min-h-[260px] w-full sm:aspect-[21/10] lg:max-h-[560px]">
            <Image
              src={mapSrc}
              alt={mapAlt}
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>

          {footerNote && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-[#F8F9FB] px-5 py-3 text-xs text-[#475467]">
              <span>{footerNote}</span>
              <span className="font-semibold text-[#111827]">
                24/7 Dispatch Telemetry
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}