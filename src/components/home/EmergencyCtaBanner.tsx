import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export interface EmergencyCtaBannerProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const DEFAULT_CTA_BANNER = {
  eyebrow: "AVAILABLE RIGHT NOW",
  heading: "Need Help Getting Back on the Road?",
  subtitle:
    "Speak straight to our emergency dispatch desk or reserve scheduled logistics in seconds. Our fleet is primed and on-call 24 hours a day.",
  imageSrc: "/images/home/emergency-cta-bg.jpg",
  imageAlt:
    "Wick Recovery flatbed truck assisting a motorist on the motorway at dusk",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:+441217654321",
  secondaryLabel: "Get the Quote Now",
  secondaryHref: "/contact",
};

export default function EmergencyCtaBanner({
  eyebrow = DEFAULT_CTA_BANNER.eyebrow,
  heading = DEFAULT_CTA_BANNER.heading,
  subtitle = DEFAULT_CTA_BANNER.subtitle,
  imageSrc = DEFAULT_CTA_BANNER.imageSrc,
  imageAlt = DEFAULT_CTA_BANNER.imageAlt,
  primaryLabel = DEFAULT_CTA_BANNER.primaryLabel,
  primaryHref = DEFAULT_CTA_BANNER.primaryHref,
  secondaryLabel = DEFAULT_CTA_BANNER.secondaryLabel,
  secondaryHref = DEFAULT_CTA_BANNER.secondaryHref,
}: EmergencyCtaBannerProps) {
  return (
    <section
      aria-labelledby="emergency-cta-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-2xl bg-secondary shadow-[0_14px_34px_rgba(16,24,40,0.14)]">
          {/* Background image */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1439px) 100vw, 1440px"
              className="object-cover object-right sm:object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-secondary/75 via-transparent to-secondary/35"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 px-6 py-11 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="max-w-[560px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
                {eyebrow}
              </p>

              <h2
                id="emergency-cta-heading"
                className="mt-3 text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground"
              >
                {heading}
              </h2>

              <p className="mt-4 max-w-[500px] text-sm leading-[1.7] text-foreground/85 sm:text-base">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={primaryHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-primary px-5 text-sm font-semibold text-foreground transition-colors hover:bg-primary-hover"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  <span>{primaryLabel}</span>
                </a>

                <Link
                  href={secondaryHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-foreground/20 bg-secondary/80 px-5 text-sm font-semibold text-foreground backdrop-blur-xs transition-colors hover:border-foreground/40 hover:bg-secondary"
                >
                  <span>{secondaryLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}