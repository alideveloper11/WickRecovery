import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export interface ImmediateRecoveryBannerProps {
  badgeText?: string;
  heading?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  lineDurationSeconds?: number;
}

const DEFAULT_IMMEDIATE_RECOVERY_DATA = {
  badgeText: "PRIORITY DISPATCH DESK ACTIVE",
  heading: "Need Immediate Vehicle Recovery?",
  subtitle:
    "Contact our operations team right now to arrange rapid breakdown rescue, discuss commercial transport quotes, or deploy an emergency response flatbed.",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375 531355",
  secondaryLabel: "Request for Quote",
  secondaryHref: "/contact",
  lineDurationSeconds: 8,
};

export default function ImmediateRecoveryBanner({
  badgeText = DEFAULT_IMMEDIATE_RECOVERY_DATA.badgeText,
  heading = DEFAULT_IMMEDIATE_RECOVERY_DATA.heading,
  subtitle = DEFAULT_IMMEDIATE_RECOVERY_DATA.subtitle,
  primaryLabel = DEFAULT_IMMEDIATE_RECOVERY_DATA.primaryLabel,
  primaryHref = DEFAULT_IMMEDIATE_RECOVERY_DATA.primaryHref,
  secondaryLabel = DEFAULT_IMMEDIATE_RECOVERY_DATA.secondaryLabel,
  secondaryHref = DEFAULT_IMMEDIATE_RECOVERY_DATA.secondaryHref,
  lineDurationSeconds = DEFAULT_IMMEDIATE_RECOVERY_DATA.lineDurationSeconds,
}: ImmediateRecoveryBannerProps) {
  return (
    <section
      aria-labelledby="immediate-recovery-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F14] px-6 py-12 text-center shadow-[0_18px_40px_rgba(16,24,40,0.16)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* 3 evenly spaced backslash (\) lines sliding as a group from bottom-left to bottom-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div
              className="immediate-backslash-group absolute inset-y-0 left-0 flex items-end gap-16 sm:gap-24 lg:gap-28"
              style={
                {
                  "--streak-duration": `${lineDurationSeconds}s`,
                } as React.CSSProperties
              }
            >
              <span className="h-[155%] w-[2px] origin-bottom -rotate-[32deg] bg-gradient-to-t from-white/25 via-white/15 to-transparent" />
              <span className="h-[155%] w-[2px] origin-bottom -rotate-[32deg] bg-gradient-to-t from-primary/55 via-primary/25 to-transparent" />
              <span className="h-[155%] w-[2px] origin-bottom -rotate-[32deg] bg-gradient-to-t from-white/25 via-white/15 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-[980px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary sm:text-[11px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              <span>{badgeText}</span>
            </div>

            <h2
              id="immediate-recovery-heading"
              className="mt-4 text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground lg:whitespace-nowrap"
            >
              {heading}
            </h2>

            <p className="mx-auto mt-4 max-w-[620px] text-sm leading-[1.7] text-foreground/80 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={primaryHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-primary px-6 text-sm font-semibold text-foreground shadow-[0_8px_20px_rgba(230,26,36,0.35)] transition-colors hover:bg-primary-hover"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                <span>{primaryLabel}</span>
              </a>

              <Link
                href={secondaryHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-white/15 bg-white/10 px-6 text-sm font-semibold text-foreground backdrop-blur-xs transition-colors hover:border-white/30 hover:bg-white/15"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}