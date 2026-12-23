import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  recoveryCoverageBannerData,
  type RecoveryCoverageBannerData,
} from "@/data/recoveryCoverageBanner";

export interface RecoveryCoverageBannerProps {
  data?: RecoveryCoverageBannerData;
}

export default function RecoveryCoverageBanner({
  data = recoveryCoverageBannerData,
}: RecoveryCoverageBannerProps) {
  const [primaryBlock, secondaryBlock] = data.blocks;

  return (
    <section
      aria-labelledby="recovery-coverage-heading"
      className="relative w-full overflow-hidden bg-black text-foreground"
    >
      {/* Layered SVG Red Ribbon Waves (Top-Right & Bottom-Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        {/* Top-right crimson waves */}
        <path
          d="M910,0 L1440,0 L1440,420 C1310,390 1245,305 1135,280 C1025,255 985,120 910,0 Z"
          fill="#4A070B"
        />
        <path
          d="M1050,0 L1440,0 L1440,275 C1345,250 1280,175 1190,130 C1130,100 1095,55 1050,0 Z"
          fill="#8A0D14"
        />
        <path
          d="M1225,0 L1440,0 L1440,145 C1375,120 1315,72 1225,0 Z"
          fill="#E61A24"
        />

        {/* Bottom-left crimson waves */}
        <path
          d="M0,375 C135,410 230,520 365,575 C460,615 510,695 545,760 L0,760 Z"
          fill="#4A070B"
        />
        <path
          d="M0,535 C115,565 190,655 295,760 L0,760 Z"
          fill="#8A0D14"
        />
        <path
          d="M0,670 C75,685 125,722 162,760 L0,760 Z"
          fill="#E61A24"
        />
      </svg>

      {/* Lighter Readability Scrim (keeps text crisp, lets SVG waves pop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/25 to-transparent"
      />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 py-14 sm:py-16 lg:px-10 lg:py-20">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[3px] bg-primary"
              />
              <span>{data.eyebrow}</span>
            </p>

            <h2
              id="recovery-coverage-heading"
              className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
            >
              {data.heading}
            </h2>

            <p className="mt-2.5 text-base font-medium text-white/80 sm:text-lg">
              {data.subtitle}
            </p>
          </div>

          <Link
            href={data.ctaHref}
            className="cta-label inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-[6px] border border-white/15 bg-black/85 px-5 text-white transition-colors duration-200 hover:border-primary hover:bg-primary"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Primary Lead Paragraph */}
        {primaryBlock && (
          <div className="mt-10 max-w-[1220px]">
            <p className="text-sm leading-[1.8] text-white/90 sm:text-base lg:text-[17px]">
              {primaryBlock.description}
            </p>
          </div>
        )}

        {/* Secondary Feature Block */}
        {secondaryBlock && (
          <div className="mt-10 max-w-[1220px] lg:mt-12">
            <h3 className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-extrabold leading-[1.18] tracking-[-0.02em] text-white">
              {secondaryBlock.heading}
            </h3>
            <p className="mt-4 text-sm leading-[1.8] text-white/90 sm:text-base lg:text-[17px]">
              {secondaryBlock.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}