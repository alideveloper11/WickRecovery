import {
  CarFront,
  Gauge,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  recoverySolutionsData,
  type RecoverySolutionItem,
  type SolutionIconName,
} from "@/data/recoverySolutions";

const iconMap: Record<SolutionIconName, LucideIcon> = {
  "car-alert": CarFront,
  wrench: Wrench,
  truck: Truck,
};

export interface RecoverySolutionsProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  badgeText?: string;
  items?: RecoverySolutionItem[];
}

export default function RecoverySolutions({
  eyebrow = "COMPREHENSIVE CAPABILITIES",
  heading = "Recovery Solutions for Every Journey",
  subtitle = "Explore our vehicle recovery, towing, and roadside assistance services to find the support that best matches your situation. Built for private motorists, prestige vehicles, and fleet operators.",
  badgeText = "Fastest live route dispatch within London, M25 & Major Motorway links",
  items = recoverySolutionsData,
}: RecoverySolutionsProps) {
  return (
    <section
      id="services-list"
      aria-labelledby="recovery-solutions-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="recovery-solutions-heading"
              className="mt-2.5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#475467] sm:text-[15px]">
              {subtitle}
            </p>
          </div>

          {badgeText && (
            <div className="inline-flex w-fit items-center gap-2.5 rounded-lg border border-slate-200/80 bg-[#F1F5F9] px-4 py-2.5 text-xs font-semibold text-[#111827] sm:text-[13px] lg:shrink-0">
              <Gauge
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={2.2}
              />
              <span>{badgeText}</span>
            </div>
          )}
        </div>

        {/* 3-Column Solution Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-xl border border-slate-200/80 border-t-2 border-t-primary bg-white p-7 shadow-[0_4px_20px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:border-t-primary hover:shadow-[0_12px_28px_rgba(16,24,40,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EFF4FA] text-[#111827] transition-colors duration-200 group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6"
                    strokeWidth={2}
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-[-0.015em] text-[#111827]">
                  {item.title}
                </h3>

                <p className="card-paragraph mt-2.5 text-[#475467]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}