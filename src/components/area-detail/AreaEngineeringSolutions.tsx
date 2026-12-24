import Image from "next/image";
import {
  Building2,
  MapPin,
  Receipt,
  Route,
  type LucideIcon,
} from "lucide-react";
import type {
  AreaCapabilityIconName,
  AreaEngineeringSolutionsData,
} from "@/data/areaDetailData";

const capabilityIconMap: Record<AreaCapabilityIconName, LucideIcon> = {
  route: Route,
  "map-pin": MapPin,
  building: Building2,
  receipt: Receipt,
};

export interface AreaEngineeringSolutionsProps {
  data: AreaEngineeringSolutionsData;
}

export default function AreaEngineeringSolutions({
  data,
}: AreaEngineeringSolutionsProps) {
  return (
    <section
      aria-labelledby="area-engineering-heading"
      className="w-full bg-[#F8FAFC] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Eyebrow, Heading, Intro & 2x2 Cards */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              <Building2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{data.eyebrow}</span>
            </p>

            <h2
              id="area-engineering-heading"
              className="mt-2.5 max-w-[680px] text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.title}
            </h2>

            <p className="mt-3.5 max-w-[660px] text-sm leading-[1.7] text-[#475467] sm:text-base">
              {data.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {data.capabilities.map((item) => {
              const Icon = capabilityIconMap[item.icon];

              return (
                <article
                  key={item.id}
                  className="group rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_16px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_12px_26px_rgba(16,24,40,0.07)] sm:p-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FEF2F2] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </span>

                  <h3 className="mt-4 text-base font-extrabold leading-snug text-[#111827]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-[1.65] text-[#475467] sm:text-[13.5px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: Full-Height Field Photo with Bottom Caption Scrim */}
        <div className="lg:col-span-5">
          <div className="group relative flex h-full min-h-[380px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0D0F14] shadow-[0_16px_38px_rgba(16,24,40,0.12)] sm:min-h-[460px] lg:min-h-full">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"
            />

            <div className="relative z-10 p-6 text-white sm:p-8">
              <h3 className="text-xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                {data.imageCaption.title}
              </h3>

              <p className="mt-2 max-w-[460px] text-xs leading-[1.65] text-white/80 sm:text-[13.5px]">
                {data.imageCaption.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}