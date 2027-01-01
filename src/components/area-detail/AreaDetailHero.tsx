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
  data: AreaHeroData & {
    showcaseImage?: {
      src: string;
      alt: string;
    };
    showcaseTitle?: string;
    showcaseSubtitle?: string;
  };
}

export default function AreaDetailHero({ data }: AreaDetailHeroProps) {
  const showcaseImage = data.showcaseImage ?? data.image;
  const showcaseTitle =
    data.showcaseTitle ?? `${data.titleHighlight} Dispatch Hub`;
  const showcaseSubtitle =
    data.showcaseSubtitle ??
    "Live recovery patrol coverage, damage-free loading, and direct routing.";

  return (
    <section
      aria-labelledby="area-detail-hero-heading"
      className="relative mt-10 px-6 lg:px-10 flex min-h-[540px] w-full items-center overflow-hidden bg-[#070709] text-white lg:min-h-[610px]"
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
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/45"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Copy, CTAs & Metrics */}
          <div className="lg:col-span-7">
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
              <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {data.metrics.map((metric) => {
                  const Icon = metricIconMap[metric.icon];

                  return (
                    <li
                      key={metric.id}
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111318]/85 px-3.5 py-3 backdrop-blur-xs"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4"
                          strokeWidth={2.2}
                        />
                      </span>

                      <div className="min-w-0">
                        <p className="text-xs font-extrabold leading-tight text-white sm:text-sm">
                          {metric.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/60">
                          {metric.subtitle}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right Column: Dynamic Framed Showcase Card */}
          <div className="w-full lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#070709]/85 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070709]">
                <Image
                  src={showcaseImage.src}
                  alt={showcaseImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="border-t border-primary/40 bg-gradient-to-r from-[#070709] via-[#120b0d] to-[#070709] px-5 py-4 sm:px-6">
                <p className="text-sm font-bold text-white sm:text-base">
                  {showcaseTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {showcaseSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}