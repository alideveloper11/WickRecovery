import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-20px)] w-full items-center overflow-hidden bg-secondary">
      {/* Full-bleed background image */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/home/hero-bg.jpg"
          alt="WickRecovery Scania flatbed truck recovering a vehicle on the motorway at night"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />
        {/* Dark left-to-right gradient overlay so text stays crisp like Figma */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-secondary/40"
        />
      </div>

      {/* Inner responsive container matching your old project pattern */}
      <div className="relative z-10 mx-auto w-full px-8 py-14 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-center">
            <div className="max-w-[820px]">
                {/* Badge */}
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-secondary/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-foreground backdrop-blur-sm sm:text-xs">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    24/7 Roadside &amp; Transportation Assistance
                </p>

                {/* Heading */}
                <h1 className="mt-6 text-[clamp(2.4rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground">
                    <span className="block lg:whitespace-nowrap">
                    Reliable Vehicle Recovery,
                    </span>
                    <span className="mt-1 block text-primary lg:whitespace-nowrap">
                    When You Need It Most
                    </span>
                </h1>

                {/* Subtitle stays narrower so it wraps neatly to 3 lines like Figma */}
                <p className="mt-5 max-w-[580px] text-sm leading-[1.75] text-foreground/85 sm:text-base">
                    Professional vehicle recovery and roadside assistance to help you get moving
                    again. Fast dispatch, dedicated flatbed transport, and specialist equipment
                    across the region.
                </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="tel:+440000000000"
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
        </div>
      </div>
    </section>
  );
}