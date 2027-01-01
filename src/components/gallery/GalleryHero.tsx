import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type GalleryHeroStatIcon = "shield" | "clock" | "sparkles";

export interface GalleryHeroStatItem {
  id: string;
  value: string;
  label: string;
  icon: GalleryHeroStatIcon;
}

export interface GalleryHeroProps {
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
  stats?: GalleryHeroStatItem[];
}

const iconMap: Record<GalleryHeroStatIcon, LucideIcon> = {
  shield: ShieldCheck,
  clock: Clock,
  sparkles: Sparkles,
};

const DEFAULT_GALLERY_HERO = {
  badgeText: "FIELD LOGBOOK • INCIDENT VERIFIED",
  headingStart: "Our Recovery",
  headingHighlight: "Gallery",
  subtitle:
    "Explore our heavy-duty recovery units, specialist tilt-and-slide flatbeds, and precision roadside assistance operations documented live across nationwide highways and urban corridors.",
  imageSrc: "/images/gallery/gallery-hero-bg.jpg",
  imageAlt:
    "Recovery technician securing a vehicle onto a flatbed truck behind traffic cones on a UK highway",
  showcaseSrc: "/images/home/hero-showcase.jpg",
  showcaseAlt:
    "Wick Recovery flatbed truck transporting a vehicle with certified soft-tie wheel lashings",
  showcaseTitle: "Verified Field Operations & Fleet",
  showcaseSubtitle:
    "Real roadside recoveries, tilt-and-slide loading, and specialist transport documented on site.",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375531355",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "/services",
  stats: [
    {
      id: "verified-imagery",
      value: "100% Verified",
      label: "Live Incident Imagery",
      icon: "shield",
    },
    {
      id: "urban-dispatch",
      value: "< 35 Min",
      label: "Average Urban Dispatch",
      icon: "clock",
    },
    {
      id: "zero-scrape",
      value: "Zero-Scrape",
      label: "Low Approach Certified",
      icon: "sparkles",
    },
  ] satisfies GalleryHeroStatItem[],
};

export default function GalleryHero({
  badgeText = DEFAULT_GALLERY_HERO.badgeText,
  headingStart = DEFAULT_GALLERY_HERO.headingStart,
  headingHighlight = DEFAULT_GALLERY_HERO.headingHighlight,
  subtitle = DEFAULT_GALLERY_HERO.subtitle,
  imageSrc = DEFAULT_GALLERY_HERO.imageSrc,
  imageAlt = DEFAULT_GALLERY_HERO.imageAlt,
  showcaseSrc = DEFAULT_GALLERY_HERO.showcaseSrc,
  showcaseAlt = DEFAULT_GALLERY_HERO.showcaseAlt,
  showcaseTitle = DEFAULT_GALLERY_HERO.showcaseTitle,
  showcaseSubtitle = DEFAULT_GALLERY_HERO.showcaseSubtitle,
  primaryLabel = DEFAULT_GALLERY_HERO.primaryLabel,
  primaryHref = DEFAULT_GALLERY_HERO.primaryHref,
  secondaryLabel = DEFAULT_GALLERY_HERO.secondaryLabel,
  secondaryHref = DEFAULT_GALLERY_HERO.secondaryHref,
  stats = DEFAULT_GALLERY_HERO.stats,
}: GalleryHeroProps) {
  return (
    <section
      aria-labelledby="gallery-hero-heading"
      className="relative px-6 lg:px-10 flex min-h-[540px] mt-10 w-full items-center overflow-hidden bg-[#070709] text-foreground lg:min-h-[600px]"
    >
      {/* Background Image & Gradient Overlays */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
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
          {/* Left Column: Copy, CTAs & Stats */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/95 backdrop-blur-xs sm:text-[11px]">
              <Camera
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-primary"
                strokeWidth={2.2}
              />
              <span>{badgeText}</span>
            </div>

            {/* Heading */}
            <h1
              id="gallery-hero-heading"
              className="mt-5 text-[clamp(2.25rem,4.6vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
            >
              {headingStart}{" "}
              <span className="text-primary">{headingHighlight}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-[600px] text-sm leading-[1.7] text-white/80 sm:text-base lg:text-[17px]">
              {subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href={primaryHref}
                className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:border-white hover:bg-primary-hover"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                <span>{primaryLabel}</span>
              </Link>

              <Link
                href={secondaryHref}
                className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-white/20 bg-white/10 px-6 text-white backdrop-blur-xs transition-colors duration-200 hover:border-primary hover:bg-white/15"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            {/* Bottom 3-Column Stats Strip */}
            {stats.length > 0 && (
              <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {stats.map((stat) => {
                  const Icon = iconMap[stat.icon];

                  return (
                    <li
                      key={stat.id}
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
                          {stat.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/60">
                          {stat.label}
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
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#070709]/85 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070709]">
                <Image
                  src={showcaseSrc}
                  alt={showcaseAlt}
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