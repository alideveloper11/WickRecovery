import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  FileText,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type AboutHeroBadgeIcon = "shield" | "car" | "file";

export interface AboutHeroFeatureItem {
  id: string;
  label: string;
  icon: AboutHeroBadgeIcon;
}

export interface AboutHeroProps {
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
  features?: AboutHeroFeatureItem[];
}

const iconMap: Record<AboutHeroBadgeIcon, LucideIcon> = {
  shield: ShieldCheck,
  car: CarFront,
  file: FileText,
};

const DEFAULT_ABOUT_HERO = {
  badgeText: "NATIONAL INCIDENT LOGISTICS",
  headingStart: "About",
  headingHighlight: "Wick Recovery",
  subtitle:
    "Discover our disciplined approach to rapid vehicle extraction, specialized roadside assistance, and mission-critical fleet transport across England, Wales, and national motorway corridors.",
  imageSrc: "/images/about/about-hero-bg.jpg",
  imageAlt:
    "Wick Recovery flatbed truck transporting a dark SUV along a wet UK motorway",
  showcaseSrc: "/images/home/hero-showcase.jpg",
  showcaseAlt:
    "Wick Recovery flatbed unit safely transporting a vehicle on a UK motorway",
  showcaseTitle: "Trusted National Vehicle Recovery",
  showcaseSubtitle:
    "Fully insured operators, modern flatbed fleet, and 24/7 dispatch across England and Wales.",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375531355",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "/services",
  features: [
    {
      id: "fully-insured-transit",
      label: "Fully Insured Transit (£5M Coverage)",
      icon: "shield",
    },
    {
      id: "passenger-ev-commercials",
      label: "Passenger, EV & Light Commercials",
      icon: "car",
    },
    {
      id: "direct-commercial-billing",
      label: "Direct Commercial Billing & Invoicing",
      icon: "file",
    },
  ] satisfies AboutHeroFeatureItem[],
};

export default function AboutHero({
  badgeText = DEFAULT_ABOUT_HERO.badgeText,
  headingStart = DEFAULT_ABOUT_HERO.headingStart,
  headingHighlight = DEFAULT_ABOUT_HERO.headingHighlight,
  subtitle = DEFAULT_ABOUT_HERO.subtitle,
  imageSrc = DEFAULT_ABOUT_HERO.imageSrc,
  imageAlt = DEFAULT_ABOUT_HERO.imageAlt,
  showcaseSrc = DEFAULT_ABOUT_HERO.showcaseSrc,
  showcaseAlt = DEFAULT_ABOUT_HERO.showcaseAlt,
  showcaseTitle = DEFAULT_ABOUT_HERO.showcaseTitle,
  showcaseSubtitle = DEFAULT_ABOUT_HERO.showcaseSubtitle,
  primaryLabel = DEFAULT_ABOUT_HERO.primaryLabel,
  primaryHref = DEFAULT_ABOUT_HERO.primaryHref,
  secondaryLabel = DEFAULT_ABOUT_HERO.secondaryLabel,
  secondaryHref = DEFAULT_ABOUT_HERO.secondaryHref,
  features = DEFAULT_ABOUT_HERO.features,
}: AboutHeroProps) {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative px-6 lg:px-10 flex min-h-[540px] w-full items-center overflow-hidden bg-secondary text-foreground lg:min-h-[620px] mt-10"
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
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Copy, CTAs & Features */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-xs sm:text-[11px]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-primary"
              />
              <span>{badgeText}</span>
            </div>

            {/* Heading */}
            <h1
              id="about-hero-heading"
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

            {/* Bottom 3-Column Feature Cards */}
            {features.length > 0 && (
              <ul className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {features.map((feature) => {
                  const Icon = iconMap[feature.icon];

                  return (
                    <li
                      key={feature.id}
                      className="flex items-center gap-3 rounded-md border border-white/10 bg-black/55 px-3.5 py-3 backdrop-blur-xs"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-primary"
                        strokeWidth={2.2}
                      />
                      <span className="text-xs font-medium leading-snug text-white/90">
                        {feature.label}
                      </span>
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