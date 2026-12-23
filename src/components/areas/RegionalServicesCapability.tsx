import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CarFront,
  Siren,
  TrafficCone,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  regionalServicesCapabilityData,
  type RegionalCapabilityIconName,
  type RegionalCapabilityItem,
} from "@/data/regionalServicesCapability";

const iconMap: Record<RegionalCapabilityIconName, LucideIcon> = {
  "car-alert": CarFront,
  siren: Siren,
  activity: Activity,
  truck: Truck,
  wrench: Wrench,
  "traffic-cone": TrafficCone,
};

export interface RegionalServicesCapabilityProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: RegionalCapabilityItem[];
  scrollDurationSeconds?: number;
}

export default function RegionalServicesCapability({
  eyebrow = "REGIONAL OPERATIONS CAPABILITY",
  heading = "Services Available Across Covered Regions",
  subtitle = "Every regional patrol unit is equipped for specialized vehicle handling.",
  ctaLabel = "Explore Our Services",
  ctaHref = "/services",
  items = regionalServicesCapabilityData,
  scrollDurationSeconds = 36,
}: RegionalServicesCapabilityProps) {
  const duplicatedItems = [...items, ...items];

  return (
    <section
      aria-labelledby="regional-services-capability-heading"
      className="w-full overflow-hidden bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="regional-services-capability-heading"
              className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          <Link
            href={ctaHref}
            className="cta-label inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-[6px] border-2 border-secondary bg-secondary px-5 text-white transition-colors duration-200 hover:border-primary hover:bg-[#1A1E26]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Right-to-Left Continuous Square Card Scroller */}
      <div className="relative mt-10 w-full overflow-hidden">
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-14"
        />

        <div
          className="wick-marquee-track gap-4 px-2 py-2 sm:gap-5"
          style={
            {
              "--marquee-duration": `${scrollDurationSeconds}s`,
            } as React.CSSProperties
          }
        >
          {duplicatedItems.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isDuplicate = idx >= items.length;

            return (
              <Link
                key={`${item.id}-${idx}`}
                href={`/services/${item.slug}`}
                aria-hidden={isDuplicate || undefined}
                tabIndex={isDuplicate ? -1 : undefined}
                className="group flex h-[264px] w-[256px] shrink-0 flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F4F7FB] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(16,24,40,0.07)] sm:h-[280px] sm:w-[276px] sm:p-6"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/70 bg-white text-primary shadow-[0_2px_6px_rgba(16,24,40,0.04)] transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.1}
                    />
                  </span>

                  <h3 className="mt-5 text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#111827] transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[13px] leading-[1.55] text-[#475467]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-primary">
                    {item.metaLabel}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[#667085] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}