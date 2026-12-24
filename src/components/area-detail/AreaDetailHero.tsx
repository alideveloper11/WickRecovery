import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { AreaHeroData, AreaHeroMetricIcon } from "@/data/areaDetailData";

const metricIconMap: Record<AreaHeroMetricIcon, LucideIcon> = {
  shield: ShieldCheck,
  clock: Clock,
  truck: Truck,
};

export interface AreaDetailHeroProps {
  data: AreaHeroData;
}

export default function AreaDetailHero({ data }: AreaDetailHeroProps) {
  return (
    <section
      aria-labelledby="area-detail-hero-heading"
      className="relative flex min-h-[540px] mt-20 w-full items-center overflow-hidden bg-[#070709] text-white lg:min-h-[610px]"
    >
      {/* Background Photo & Directional Scrims */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={data.image.src}
          alt={data.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/45"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-[780px]">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-primary/35 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/95 backdrop-blur-xs sm:text-[11px]">
            <MapPin
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-primary"
              strokeWidth={2.2}
            />
            <span>{data.eyebrow}</span>
          </div>

          {/* Headline */}
          <h1
            id="area-detail-hero-heading"
            className="mt-5 text-[clamp(2.25rem,4.7vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
          >
            {data.titlePrefix}
            <br />
            <span className="text-primary">{data.titleHighlight}</span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[610px] text-sm leading-[1.7] text-white/80 sm:text-base lg:text-[17px]">
            {data.description}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              href={data.primaryButton.href}
              className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:border-white hover:bg-primary-hover"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              <span>{data.primaryButton.text}</span>
            </Link>

            <Link
              href={data.secondaryButton.href}
              className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-white/20 bg-[#12141A]/85 px-6 text-white backdrop-blur-xs transition-colors duration-200 hover:border-primary hover:bg-[#12141A]"
            >
              <span>{data.secondaryButton.text}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Bottom 3-Column Metrics Strip */}
          {data.metrics.length > 0 && (
            <ul className="mt-10 grid max-w-[760px] grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              {data.metrics.map((metric) => {
                const Icon = metricIconMap[metric.icon];

                return (
                  <li
                    key={metric.id}
                    className="flex items-center gap-3.5 rounded-lg border border-white/10 bg-[#111318]/85 px-4 py-3.5 backdrop-blur-xs"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4"
                        strokeWidth={2.2}
                      />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-extrabold leading-tight text-white sm:text-[15px]">
                        {metric.title}
                      </p>
                      <p className="mt-0.5 text-xs text-white/60">
                        {metric.subtitle}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}