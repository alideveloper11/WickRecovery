import Link from "next/link";
import {
  ArrowRight,
  Asterisk,
  BatteryWarning,
  Gauge,
  HardHat,
  ShieldAlert,
  SlidersHorizontal,
  Truck,
  Wrench,
  Cog,
  type LucideIcon,
} from "lucide-react";
import {
  fleetCapabilitiesData,
  type CapabilityIconName,
  type FleetCapabilitiesData,
} from "@/data/fleetCapabilities";

const iconMap: Record<CapabilityIconName, LucideIcon> = {
  "car-battery": BatteryWarning,
  "alert-octagon": ShieldAlert,
  asterisk: Asterisk,
  truck: Truck,
  sliders: SlidersHorizontal,
  gauge: Gauge,
  wrench: Wrench,
  settings: Cog,
  "hard-hat": HardHat,
};

export interface FleetCapabilitiesProps {
  data?: FleetCapabilitiesData;
}

export default function FleetCapabilities({
  data = fleetCapabilitiesData,
}: FleetCapabilitiesProps) {
  return (
    <section
      aria-labelledby="fleet-capabilities-heading"
      className="w-full bg-[#F6F8FB] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[680px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              {data.eyebrow}
            </p>
            <h2
              id="fleet-capabilities-heading"
              className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.09em] text-[#334155]">
            {data.metaLabel}
          </p>
        </div>

        {/* 3x3 Responsive Capabilities Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {data.items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_18px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_12px_28px_rgba(16,24,40,0.07)] sm:p-7"
              >
                <div>
                  {/* Top Row: Badge + Red Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-[4px] bg-[#EEF2F6] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#B41920] sm:text-[10.5px]">
                      {item.badge}
                    </span>

                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#B41920] transition-colors group-hover:text-primary"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-5 text-lg font-bold leading-snug tracking-[-0.015em] text-[#111827] transition-colors group-hover:text-primary sm:text-[19px]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#475467] sm:text-sm">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-7 flex items-center justify-between text-[13px] font-bold text-[#111827] transition-colors group-hover:text-primary">
                  <span>Learn More</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Centered Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href={data.ctaHref}
            className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-secondary bg-secondary px-7 text-white transition-colors duration-200 hover:border-primary hover:bg-[#1A1E26]"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}