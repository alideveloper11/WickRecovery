import Image from "next/image";
import { MapPin, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import type {
  ServiceSpecificationData,
  ServiceSpecIconName,
} from "@/data/serviceDetailData";

const iconMap: Record<ServiceSpecIconName, LucideIcon> = {
  zap: Zap,
  "shield-check": ShieldCheck,
  "map-pin": MapPin,
};

export interface ServiceSpecificationProps {
  data: ServiceSpecificationData;
}

export default function ServiceSpecification({
  data,
}: ServiceSpecificationProps) {
  return (
    <section
      aria-labelledby="service-specification-heading"
      className="w-full bg-white px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Header + 3 Stacked Feature Cards */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="service-specification-heading"
            className="mt-2.5 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-4 max-w-[600px] text-sm leading-[1.7] text-[#475467] sm:text-base">
            {data.description}
          </p>

          {/* Feature Cards */}
          <div className="mt-8 space-y-3.5">
            {data.features.map((feature) => {
              const Icon = iconMap[feature.icon];

              return (
                <article
                  key={feature.id}
                  className="group flex items-start gap-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-all duration-200 hover:border-primary/35 hover:bg-white hover:shadow-[0_8px_22px_rgba(16,24,40,0.06)] sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </span>

                  <div>
                    <h3 className="text-[15px] font-bold leading-snug text-[#111827] sm:text-base">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-[1.6] text-[#475467] sm:text-[13.5px]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: Rounded Photo with Bottom Dark Caption Overlay */}
        <div className="lg:col-span-6">
          <div className="group relative min-h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0D0F14] shadow-[0_14px_34px_rgba(16,24,40,0.1)] sm:min-h-[440px] lg:min-h-[480px]">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            {/* Bottom Dark Gradient Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"
            />

            {/* Floating Bottom Caption */}
            <div className="absolute right-5 bottom-5 left-5 z-10 sm:right-7 sm:bottom-7 sm:left-7">
              <span className="inline-flex items-center rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                {data.imageBadge.eyebrow}
              </span>

              <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                {data.imageBadge.title}
              </h3>

              <p className="mt-1.5 max-w-[460px] text-xs leading-[1.6] text-white/80 sm:text-[13.5px]">
                {data.imageBadge.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}