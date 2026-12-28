import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export interface AreaDispatchBannerProps {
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
}

export default function AreaDispatchBanner({
  badgeText = "24/7 BREAKDOWN DISPATCH LINE",
  headingStart = "Need",
  headingHighlight = "Vehicle Recovery",
  headingEnd = "in Your Area?",
  subtitle = "Speak directly to our incident controllers. We will assess your vehicle location and deploy the nearest tilt-bed recovery unit to your position immediately.",
  imageSrc = "/images/areas/area-dispatch-bg.jpg",
  imageAlt = "Recovery operator beside a flatbed truck on a motorway during evening traffic",
  primaryLabel = "Call for Recovery",
  primaryHref = "tel:01375 531355",
  secondaryLabel = "Request a Quote",
  secondaryHref = "/contact",
}: AreaDispatchBannerProps) {
  return (
    <section
      aria-labelledby="area-dispatch-banner-heading"
      className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden bg-secondary text-foreground lg:min-h-[430px]"
    >
      {/* Background Image + Layered Dark Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${imageSrc}")` }}
        role="img"
        aria-label={imageAlt}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-black/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/75"
      />

      {/* Centered Content */}
      <div className="relative z-20 mx-auto max-w-[920px] px-6 py-14 text-center lg:px-10 lg:py-16">
        <span className="inline-flex items-center rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-foreground/90 backdrop-blur-xs sm:text-[11px]">
          {badgeText}
        </span>

        <h2
          id="area-dispatch-banner-heading"
          className="mt-5 text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
        >
          {headingStart}{" "}
          <span className="text-primary">{headingHighlight}</span>{" "}
          {headingEnd}
        </h2>

        <p className="mx-auto mt-4 max-w-[650px] text-sm leading-[1.7] text-white/85 sm:text-base lg:text-[17px]">
          {subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href={primaryHref}
            className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:border-white hover:bg-primary-hover"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span>{primaryLabel}</span>
          </Link>

          <Link
            href={secondaryHref}
            className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-white/25 bg-[#12141A]/90 px-6 text-white backdrop-blur-xs transition-colors duration-200 hover:border-primary hover:bg-[#12141A]"
          >
            <span>{secondaryLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}