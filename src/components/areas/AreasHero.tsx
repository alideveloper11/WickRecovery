import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Gauge,
  Radar,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type AreaHeroStatIcon = "gauge" | "clock" | "truck";

export interface AreaHeroStatItem {
  id: string;
  title: string;
  subtitle: string;
  icon: AreaHeroStatIcon;
}

export interface AreasHeroProps {
  badgeText?: string;
  headingStart?: string;
  headingHighlight?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  showcaseSrc?: string;
  showcaseAlt?: string;
  showcaseTitle?: string;
  showcaseSubtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  stats?: AreaHeroStatItem[];
}

const iconMap: Record<AreaHeroStatIcon, LucideIcon> = {
  gauge: Gauge,
  clock: Clock,
  truck: Truck,
};

const DEFAULT_AREAS_HERO = {
  badgeText: "STRATEGIC INCIDENT DEPLOYMENT GRID",
  headingStart: "Vehicle Recovery",
  headingHighlight: "Areas We Cover",
  subtitle:
    "Explore rapid response roadside coverage across our primary motorway corridors, arterial routes, and metropolitan service hubs. Instant dispatch across England and surrounding networks.",
  imageSrc: "/images/areas/areas-hero-bg.jpg",
  imageAlt:
    "Wick Recovery flatbed truck parked on a wet UK motorway during overcast weather",
  showcaseSrc: "/images/home/hero-showcase.jpg",
  showcaseAlt:
    "Wick Recovery dispatch fleet covering M25, Essex, Kent, and Greater London corridors",
  showcaseTitle: "M25, Essex & Greater London corridors",
  showcaseSubtitle:
    "Live patrol units staged near key junctions for rapid roadside and motorway recovery.",
  primaryLabel: "Find Your Area",
  primaryHref: "#areas-list",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "/services",
  stats: [
    {
      id: "rapid-motorway-dispatch",
      title: "Rapid Motorway Dispatch",
      subtitle: "Avg 35-min response",
      icon: "gauge",
    },
    {
      id: "roadside-readiness",
      title: "24/7 Roadside Readiness",
      subtitle: "Continuous live telemetry",
      icon: "clock",
    },
    {
      id: "dedicated-flatbed-fleet",
      title: "Dedicated Flatbed Fleet",
      subtitle: "Hydraulic tilt & slide",
      icon: "truck",
    },
  ] satisfies AreaHeroStatItem[],
};

export default function AreasHero({
  badgeText = DEFAULT_AREAS_HERO.badgeText,
  headingStart = DEFAULT_AREAS_HERO.headingStart,
  headingHighlight = DEFAULT_AREAS_HERO.headingHighlight,
  subtitle = DEFAULT_AREAS_HERO.subtitle,
  imageSrc = DEFAULT_AREAS_HERO.imageSrc,
  imageAlt = DEFAULT_AREAS_HERO.imageAlt,
  showcaseSrc = DEFAULT_AREAS_HERO.showcaseSrc,
  showcaseAlt = DEFAULT_AREAS_HERO.showcaseAlt,
  showcaseTitle = DEFAULT_AREAS_HERO.showcaseTitle,
  showcaseSubtitle = DEFAULT_AREAS_HERO.showcaseSubtitle,
  primaryLabel = DEFAULT_AREAS_HERO.primaryLabel,
  primaryHref = DEFAULT_AREAS_HERO.primaryHref,
  secondaryLabel = DEFAULT_AREAS_HERO.secondaryLabel,
  secondaryHref = DEFAULT_AREAS_HERO.secondaryHref,
  stats = DEFAULT_AREAS_HERO.stats,
}: AreasHeroProps) {
  return (
    <section
      aria-labelledby="areas-hero-heading"
      className="relative px-6 lg:px-10 flex min-h-[540px] w-full items-center overflow-hidden bg-secondary text-foreground lg:min-h-[640px] mt-10"
    >
      {/* Background Image & Gradient Overlays */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-secondary/50"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Copy, CTAs & Stats */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-foreground/90 backdrop-blur-xs sm:text-[11px]">
              <Radar
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-primary"
                strokeWidth={2.2}
              />
              <span>{badgeText}</span>
            </div>

            {/* Heading */}
            <h1
              id="areas-hero-heading"
              className="mt-6 text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground"
            >
              {headingStart}{" "}
              <span className="text-primary">{headingHighlight}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-[620px] text-sm leading-[1.7] text-foreground/75 sm:text-base lg:text-lg">
              {subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={primaryHref}
                className="cta-label inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-foreground transition-colors duration-200 hover:border-white hover:bg-primary-hover"
              >
                <span>{primaryLabel}</span>
              </a>

              <Link
                href={secondaryHref}
                className="cta-label inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border-2 border-white/20 bg-secondary/90 px-6 text-foreground backdrop-blur-xs transition-colors duration-200 hover:border-primary hover:bg-secondary"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            {/* Bottom 3-Column Feature Strip */}
            {stats.length > 0 && (
              <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 xl:flex-nowrap">
                {stats.map((stat) => {
                  const Icon = iconMap[stat.icon];

                  return (
                    <li
                      key={stat.id}
                      className="flex shrink-0 items-center gap-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/35 bg-primary/15 text-primary">
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5"
                          strokeWidth={2}
                        />
                      </span>
                      <div>
                        <p className="text-sm font-bold leading-snug text-white">
                          {stat.title}
                        </p>
                        <p className="text-xs leading-snug text-foreground/65">
                          {stat.subtitle}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right Column: Framed Showcase Card */}
          <div className="w-full lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-foreground/15 bg-secondary/85 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                <Image
                  src={showcaseSrc}
                  alt={showcaseAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="border-t border-primary/40 bg-gradient-to-r from-secondary via-[#120b0d] to-secondary px-5 py-4 sm:px-6">
                <p className="text-sm font-bold text-foreground sm:text-base">
                  {showcaseTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-foreground/75 sm:text-sm">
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