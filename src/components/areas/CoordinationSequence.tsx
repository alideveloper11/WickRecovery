"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Crosshair,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  coordinationSequenceData,
  type CoordinationIconName,
  type CoordinationStepItem,
} from "@/data/coordinationSequence";

const iconMap: Record<CoordinationIconName, LucideIcon> = {
  crosshair: Crosshair,
  truck: Truck,
  "check-circle": CheckCircle2,
};

export interface CoordinationSequenceProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  steps?: CoordinationStepItem[];
  stepIntervalMs?: number;
  glowDurationMs?: number;
}

export default function CoordinationSequence({
  eyebrow = "COORDINATION SEQUENCE",
  heading = "From Roadside Dispatch to Safe Arrival",
  subtitle = "How our regional recovery network coordinates seamless vehicle rescue along your journey.",
  steps = coordinationSequenceData,
  stepIntervalMs = 3600,
  glowDurationMs = 1800,
}: CoordinationSequenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (steps.length <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, stepIntervalMs);

    return () => window.clearInterval(timer);
  }, [steps.length, stepIntervalMs]);

  const transitionStyle = {
    transitionDuration: `${glowDurationMs}ms`,
  };

  return (
    <section
      aria-labelledby="coordination-sequence-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[740px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h2
            id="coordination-sequence-heading"
            className="mt-2.5 text-[clamp(1.85rem,3.4vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111827]"
          >
            {heading}
          </h2>
          <p className="mt-2.5 max-w-[540px] text-sm leading-[1.65] text-[#475467] sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* 3-Step Animated Text-Glow Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isActive = index === activeIndex;

            return (
              <article
                key={step.id}
                onClick={() => setActiveIndex(index)}
                style={transitionStyle}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-7 transition-[border-color,box-shadow] ease-in-out sm:p-8 ${
                  isActive
                    ? "border-primary/45 shadow-[0_14px_34px_rgba(230,26,36,0.12)]"
                    : "border-slate-200/80 shadow-[0_4px_20px_rgba(16,24,40,0.04)] hover:border-slate-300"
                }`}
              >
                <div>
                  {/* Top Row: Step Number + Icon Box */}
                  <div className="flex items-start justify-between gap-4">
                    <span
                      style={transitionStyle}
                      className={`text-4xl font-extrabold leading-none tracking-[-0.03em] transition-[color,text-shadow] ease-in-out sm:text-[42px] ${
                        isActive
                          ? "text-primary [text-shadow:0_0_20px_rgba(230,26,36,0.28)]"
                          : "text-[#111827] [text-shadow:0_0_0_rgba(230,26,36,0)]"
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                    <div
                      style={transitionStyle}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-[background-color,color,box-shadow] ease-in-out ${
                        isActive
                          ? "bg-primary text-white shadow-[0_8px_20px_rgba(230,26,36,0.3)]"
                          : "bg-[#EEF2F6] text-[#334155] shadow-none"
                      }`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                        strokeWidth={2.1}
                      />
                    </div>
                  </div>

                  {/* Step Title — slowly glows red when active, fades back to dark black */}
                  <h3
                    style={transitionStyle}
                    className={`mt-6 text-lg font-bold tracking-[-0.015em] transition-[color,text-shadow] ease-in-out sm:text-xl ${
                      isActive
                        ? "text-primary [text-shadow:0_0_16px_rgba(230,26,36,0.22)]"
                        : "text-[#111827] [text-shadow:0_0_0_rgba(230,26,36,0)]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="card-paragraph mt-2.5 text-[#475467]">
                    {step.description}
                  </p>
                </div>

                {/* Footer Label */}
                <p
                  style={transitionStyle}
                  className={`mt-8 border-t border-slate-100 pt-4 text-[10px] font-bold uppercase tracking-[0.09em] transition-colors ease-in-out sm:text-[11px] ${
                    isActive ? "text-primary" : "text-[#667085]"
                  }`}
                >
                  {step.footerLabel}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}