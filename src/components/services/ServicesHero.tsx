import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";

export interface ServicesHeroProps {
  badgeText?: string;
  headingStart?: string;
  headingHighlight?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  highlights?: string[];
}

const DEFAULT_SERVICES_HERO = {
  badgeText: "CLINICAL ROADSIDE LOGISTICS & RECOVERY",
  headingStart: "Our Vehicle",
  headingHighlight: "Recovery Services",
  subtitle:
    "From high-velocity motorway breakdowns and roadside collisions to scheduled intercity vehicle transportation, Wick Recovery provides rapid, fully insured technical recovery solutions around the clock.",
  imageSrc: "/images/services/services-hero-bg.jpg",
  imageAlt:
    "Wick Recovery operator assisting a vehicle on a rainy UK motorway at night",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375 531355",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "#services-list",
  highlights: [
    "Professional Operators",
    "Fully Comprehensive Insurance",
    "Zero-Damage Tilt & Slide Beds",
    "ISO-Standard Securing",
  ],
};

export default function ServicesHero({
  badgeText = DEFAULT_SERVICES_HERO.badgeText,
  headingStart = DEFAULT_SERVICES_HERO.headingStart,
  headingHighlight = DEFAULT_SERVICES_HERO.headingHighlight,
  subtitle = DEFAULT_SERVICES_HERO.subtitle,
  imageSrc = DEFAULT_SERVICES_HERO.imageSrc,
  imageAlt = DEFAULT_SERVICES_HERO.imageAlt,
  primaryLabel = DEFAULT_SERVICES_HERO.primaryLabel,
  primaryHref = DEFAULT_SERVICES_HERO.primaryHref,
  secondaryLabel = DEFAULT_SERVICES_HERO.secondaryLabel,
  secondaryHref = DEFAULT_SERVICES_HERO.secondaryHref,
  highlights = DEFAULT_SERVICES_HERO.highlights,
}: ServicesHeroProps) {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-secondary text-foreground lg:min-h-[640px]"
    >
      {/* Background Image & Gradient Overlay */}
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
          className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-secondary/50"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-[820px]">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-foreground/90 backdrop-blur-xs sm:text-[11px]">
            <ShieldCheck
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-primary"
              strokeWidth={2.2}
            />
            <span>{badgeText}</span>
          </div>

          {/* Heading */}
          <h1
            id="services-hero-heading"
            className="mt-6 text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground"
          >
            {headingStart}{" "}
            <span className="text-primary">{headingHighlight}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[680px] text-sm leading-[1.7] text-foreground/75 sm:text-base lg:text-lg">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={primaryHref}
              className="cta-label inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-foreground transition-colors duration-200 hover:border-white hover:bg-primary-hover"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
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

          {/* Trust Highlights Strip */}
          {highlights.length > 0 && (
            <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-foreground/75 sm:text-[13px] lg:flex-nowrap">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap"
                >
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                    strokeWidth={2.2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}