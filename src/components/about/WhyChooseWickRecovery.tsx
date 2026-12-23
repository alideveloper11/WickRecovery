import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Headset,
  PhoneCall,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  whyChooseWickRecoveryData,
  type AdvantageIconName,
  type WhyChooseWickRecoveryData,
} from "@/data/whyChooseWickRecovery";

const iconMap: Record<AdvantageIconName, LucideIcon> = {
  car: CarFront,
  wrench: Wrench,
  truck: Truck,
  headset: Headset,
  "phone-call": PhoneCall,
};

export interface WhyChooseWickRecoveryProps {
  data?: WhyChooseWickRecoveryData;
}

export default function WhyChooseWickRecovery({
  data = whyChooseWickRecoveryData,
}: WhyChooseWickRecoveryProps) {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="w-full bg-[#F8FAFC] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Header, 5 Stacked Cards, CTA */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              {data.eyebrow}
            </p>

            <h2
              id="why-choose-heading"
              className="mt-2.5 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.heading}
            </h2>

            <p className="mt-3 max-w-[640px] text-sm leading-[1.7] text-[#475467] sm:text-base">
              {data.subtitle}
            </p>

            {/* 5 Advantage Rows */}
            <div className="mt-8 space-y-3.5">
              {data.items.map((item) => {
                const Icon = iconMap[item.icon];

                return (
                  <article
                    key={item.id}
                    className="group flex items-start gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.03)] transition-all duration-200 hover:border-primary/35 hover:shadow-[0_8px_20px_rgba(16,24,40,0.06)] sm:p-5"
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
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-[1.6] text-[#475467] sm:text-[13.5px]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-7">
            <Link
              href={data.ctaHref}
              className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-secondary bg-secondary px-6 text-white transition-colors duration-200 hover:border-primary hover:bg-[#1A1E26]"
            >
              <span>{data.ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Tall Rounded Photo with Floating Bottom Badge */}
        <div className="lg:col-span-5">
          <div className="group relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-slate-200/80 bg-[#E2E8F0] shadow-[0_14px_34px_rgba(16,24,40,0.08)] sm:min-h-[460px] lg:min-h-full">
            <Image
              src={data.imageSrc}
              alt={data.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            {/* Floating Bottom White Badge */}
            <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/80 bg-white/95 px-5 py-4 shadow-[0_10px_28px_rgba(16,24,40,0.14)] backdrop-blur-xs sm:right-5 sm:bottom-5 sm:left-5">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_rgba(230,26,36,0.55)]"
                />
                <div>
                  <h3 className="text-sm font-bold leading-snug text-[#111827] sm:text-[15px]">
                    {data.badgeTitle}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.09em] text-[#667085] sm:text-[11px]">
                    {data.badgeSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}