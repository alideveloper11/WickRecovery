import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Route,
  Siren,
  TriangleAlert,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type {
  AreaServiceCardIconName,
  AreaServicesGridData,
} from "@/data/areaDetailData";

const serviceIconMap: Record<AreaServiceCardIconName, LucideIcon> = {
  truck: Truck,
  "triangle-alert": TriangleAlert,
  siren: Siren,
  anchor: Anchor,
  route: Route,
  wrench: Wrench,
};

export interface AreaServicesGridProps {
  data: AreaServicesGridData;
}

export default function AreaServicesGrid({ data }: AreaServicesGridProps) {
  const linkLabel = data.ctaLabel ?? "Learn More Details";

  return (
    <section
      aria-labelledby="area-services-grid-heading"
      className="w-full bg-[#F6F8FB] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[820px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="area-services-grid-heading"
            className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Column Responsive Service Cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {data.items.map((item) => {
            const Icon = serviceIconMap[item.icon];

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_34px_rgba(16,24,40,0.09)]"
              >
                {/* Card Media */}
                <div className="relative h-52 w-full overflow-hidden bg-[#101216] sm:h-56">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <span className="absolute top-3.5 right-3.5 z-10 rounded-md bg-[#0B0D11]/90 px-2.5 py-1 text-[10.5px] font-bold text-white shadow-sm backdrop-blur-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-primary">
                      <Icon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={2.2}
                      />
                      <span>{item.category}</span>
                    </p>

                    <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#111827] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.68] text-[#475467] sm:text-[13.5px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-1">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] transition-colors duration-200 group-hover:text-primary sm:text-[13px]"
                    >
                      <span>{linkLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}