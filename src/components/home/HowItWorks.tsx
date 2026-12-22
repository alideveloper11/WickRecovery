"use client";

import { useEffect, useState } from "react";
import { howItWorksData, type HowItWorksStep } from "@/data/howItWorks";

interface HowItWorksProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  steps?: HowItWorksStep[];
  intervalMs?: number;
}

export default function HowItWorks({
  eyebrow = "STREAMLINED LOGISTICS",
  heading = "From Breakdown to Safe Transport",
  subtitle = "A transparent, structured process designed to get you off the roadside safely, quickly, and with total mechanical peace of mind.",
  steps = howItWorksData,
  intervalMs = 2400,
}: HowItWorksProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (steps.length <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [steps.length, intervalMs]);

  const nextIndex = steps.length > 0 ? (activeIndex + 1) % steps.length : 0;

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-2xl border border-slate-200/80 bg-[#EEF1F6] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
          {/* Header */}
          <div className="mx-auto max-w-[680px] text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4B5563] sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Steps Grid */}
          <div className="relative mt-11">
            {/* Desktop connecting red line behind cards */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[110px] right-[16.66%] left-[16.66%] z-0 hidden h-[2px] bg-primary md:block"
            />

            <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
              {steps.map((step, index) => {
                const isActive = index === activeIndex;
                const hasNextDot = index === nextIndex;

                return (
                  <article
                    key={step.id}
                    onClick={() => setActiveIndex(index)}
                    className={`relative z-10 flex cursor-pointer flex-col items-center rounded-xl bg-white px-6 py-8 text-center transition-all duration-300 ${
                      isActive
                        ? "border border-primary/80 shadow-[0_10px_28px_rgba(230,26,36,0.1)]"
                        : "border border-slate-200/70 shadow-[0_2px_10px_rgba(16,24,40,0.04)] hover:border-slate-300"
                    }`}
                  >
                    {/* Step Number Badge */}
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-xl text-base font-extrabold tracking-tight transition-colors duration-300 ${
                        isActive
                          ? "bg-primary text-foreground shadow-[0_6px_16px_rgba(230,26,36,0.3)]"
                          : "bg-[#0B0B0D] text-foreground"
                      }`}
                    >
                      {step.stepNumber}

                      {/* Dot on the next card's badge, above the card */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-3.5 w-3.5 rounded-full bg-primary ring-2 ring-white shadow-[0_0_10px_rgba(230,26,36,0.75)] transition-all duration-300 ${
                          hasNextDot
                            ? "scale-100 opacity-100"
                            : "scale-50 opacity-0"
                        }`}
                      />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#111827]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 max-w-[300px] flex-1 text-sm leading-[1.65] text-[#4B5563]">
                      {step.description}
                    </p>

                    <span
                      className={`mt-6 inline-flex items-center rounded-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-300 ${
                        hasNextDot
                          ? "bg-primary/12 text-primary"
                          : "bg-[#E8EEF8] text-[#334155]"
                      }`}
                    >
                      {step.badgeText}
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}