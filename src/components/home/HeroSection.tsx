import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";

export interface HeroSectionProps {
  showcaseSrc?: string;
  showcaseAlt?: string;
  showcaseTitle?: string;
  showcaseSubtitle?: string;
  backgroundSrc?: string;
  backgroundAlt?: string;
}

export default function HeroSection({
  showcaseSrc = "/images/home/hero-showcase.jpg",
  showcaseAlt = "WickRecovery flatbed recovery truck transporting a vehicle",
  showcaseTitle = "Professional flatbed recovery",
  showcaseSubtitle = "Safe loading, direct communication and transport to your chosen destination.",
  backgroundSrc = "/images/home/hero-bg.jpg",
  backgroundAlt = "WickRecovery Scania flatbed truck recovering a vehicle on the motorway at night",
}: HeroSectionProps) {
  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-20px)] w-full items-center overflow-hidden bg-secondary">
      {/* Full-bleed background image */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={backgroundSrc}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />
        {/* Dark left-to-right gradient overlay so text stays crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-transparent to-secondary/45"
        />
      </div>

      {/* Inner responsive container */}
      <div className="relative z-10 mx-auto w-full px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Copy & CTAs */}
          <div className="max-w-[740px] lg:col-span-7">
            {/* Badge */}
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-secondary/75 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-foreground backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-primary" />
              24/7 Roadside &amp; Transportation Assistance
            </p>

            {/* Heading */}
            <h1 className="mt-6 text-[clamp(2.35rem,4.8vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground">
              <span className="block lg:whitespace-nowrap">
                Reliable Vehicle Recovery,
              </span>
              <span className="mt-1 block text-primary lg:whitespace-nowrap">
                When You Need It Most
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-[580px] text-sm leading-[1.75] text-foreground/85 sm:text-base">
              Professional vehicle recovery and roadside assistance to help you
              get moving again. Fast dispatch, dedicated flatbed transport, and
              specialist equipment across the region.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="tel:01375531355"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-primary px-6 text-sm font-semibold text-foreground transition-colors hover:bg-primary-hover"
              >
                <PhoneCall aria-hidden="true" className="h-4 w-4" />
                <span>Call for Recovery</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-foreground/20 bg-foreground/10 px-6 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-foreground/40 hover:bg-foreground/15"
              >
                <span>Explore Our Services</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust line */}
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-muted">
              <ShieldCheck
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-primary"
              />
              <span>
                Safe Loading Guaranteed · Damage-Free Transport · Licensed
                Operators
              </span>
            </p>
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