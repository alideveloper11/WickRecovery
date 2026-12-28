import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  Phone,
  ShieldCheck,
  Star,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

export type ReviewsHeroStatIcon = "star" | "gauge" | "badge-check";

export interface ReviewsHeroStatItem {
  id: string;
  value: string;
  label: string;
  icon: ReviewsHeroStatIcon;
}

export interface ReviewsHeroProps {
  badgeText?: string;
  headingStart?: string;
  headingHighlight?: string;
  headingEnd?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  stats?: ReviewsHeroStatItem[];
}

const iconMap: Record<ReviewsHeroStatIcon, LucideIcon> = {
  star: Star,
  gauge: Gauge,
  "badge-check": BadgeCheck,
};

const DEFAULT_REVIEWS_HERO = {
  badgeText: "INDEPENDENT FIELD VERIFICATION",
  headingStart: "Customer",
  headingHighlight: "Reviews &",
  headingEnd: "Roadside Feedback",
  subtitle:
    "Read authentic experiences from stranded motorists, commercial fleet operators, and prestige vehicle owners assisted across the UK road and motorway network.",
  imageSrc: "/images/reviews/reviews-hero-bg.jpg",
  imageAlt:
    "Wick Recovery operator assisting a motorist during a night-time roadside recovery",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375 531355",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "/services",
  stats: [
    {
      id: "rating",
      value: "5.0 ★ Rating",
      label: "VERIFIED ROADSIDE SERVICE",
      icon: "star",
    },
    {
      id: "deployment",
      value: "Sub-35 Min",
      label: "AVERAGE URBAN DEPLOYMENT",
      icon: "gauge",
    },
    {
      id: "handling",
      value: "Zero-Damage",
      label: "SOFT-LASSO HANDLING",
      icon: "badge-check",
    },
  ] satisfies ReviewsHeroStatItem[],
};

export default function ReviewsHero({
  badgeText = DEFAULT_REVIEWS_HERO.badgeText,
  headingStart = DEFAULT_REVIEWS_HERO.headingStart,
  headingHighlight = DEFAULT_REVIEWS_HERO.headingHighlight,
  headingEnd = DEFAULT_REVIEWS_HERO.headingEnd,
  subtitle = DEFAULT_REVIEWS_HERO.subtitle,
  imageSrc = DEFAULT_REVIEWS_HERO.imageSrc,
  imageAlt = DEFAULT_REVIEWS_HERO.imageAlt,
  primaryLabel = DEFAULT_REVIEWS_HERO.primaryLabel,
  primaryHref = DEFAULT_REVIEWS_HERO.primaryHref,
  secondaryLabel = DEFAULT_REVIEWS_HERO.secondaryLabel,
  secondaryHref = DEFAULT_REVIEWS_HERO.secondaryHref,
  stats = DEFAULT_REVIEWS_HERO.stats,
}: ReviewsHeroProps) {
  return (
    <section
      aria-labelledby="reviews-hero-heading"
      className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-[#070709] text-foreground lg:min-h-[600px]"
    >
      {/* Background Image & Gradient Overlays */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/55"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-[780px]">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/95 backdrop-blur-xs sm:text-[11px]">
            <ShieldCheck
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-primary"
              strokeWidth={2.2}
            />
            <span>{badgeText}</span>
          </div>

          {/* Heading */}
          <h1
            id="reviews-hero-heading"
            className="mt-5 text-[clamp(2.25rem,4.6vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
          >
            {headingStart}{" "}
            <span className="text-primary">{headingHighlight}</span>
            <br />
            {headingEnd}
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-[560px] text-sm leading-[1.7] text-white/75 sm:text-base lg:text-[17px]">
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
            <ul className="mt-10 grid max-w-[740px] grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              {stats.map((stat) => {
                const Icon = iconMap[stat.icon];

                return (
                  <li
                    key={stat.id}
                    className="flex items-center gap-3.5 rounded-lg border border-white/10 bg-[#111318]/85 px-4 py-3.5 backdrop-blur-xs"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4"
                        strokeWidth={2.2}
                        fill={stat.icon === "star" ? "currentColor" : "none"}
                      />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-extrabold leading-tight text-white sm:text-[15px]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.07em] text-white/55 sm:text-[10px]">
                        {stat.label}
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