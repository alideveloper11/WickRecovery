"use client";

import { useEffect, useState } from "react";
import {
  ClipboardList,
  PhoneCall,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  serviceRecoveryStepsData,
  type ServiceRecoveryStepItem,
  type ServiceStepIconName,
} from "@/data/serviceRecoverySteps";

const iconMap: Record<ServiceStepIconName, LucideIcon> = {
  phone: PhoneCall,
  clipboard: ClipboardList,
  shield: ShieldCheck,
};

export interface ServiceRecoveryStepsProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  steps?: ServiceRecoveryStepItem[];
  stepIntervalMs?: number;
}

export default function ServiceRecoverySteps({
  eyebrow = "TRANSPARENT LOGISTICS",
  heading = "How Our Recovery Process Works",
  subtitle = "A structured, reliable 3-step recovery workflow designed to get you and your vehicle safe with zero stress.",
  steps = serviceRecoveryStepsData,
  stepIntervalMs = 3200,
}: ServiceRecoveryStepsProps) {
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

  return (
    <section
      aria-labelledby="service-recovery-steps-heading"
      className="mx-auto w-full bg-secondary px-6 py-16 text-foreground lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h2
            id="service-recovery-steps-heading"
            className="mt-2.5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-foreground"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-sm leading-[1.65] text-foreground/65 sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* 3-Step Animated Glow Cards */}
        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isActive = index === activeIndex;

            return (
              <article
                key={step.id}
                onClick={() => setActiveIndex(index)}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-7 transition-all duration-[1200ms] ease-in-out sm:p-8 ${
                  isActive
                    ? "border-primary/90 shadow-[0_0_38px_rgba(230,26,36,0.38)]"
                    : "border-white/10 shadow-none hover:border-white/25"
                }`}
              >
                {/* Base Dark Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#12141A]"
                />

                {/* Smooth Glowing Red Fade Layer */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-primary via-[#D81620] to-[#A81018] transition-opacity duration-[1200ms] ease-in-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Card Content */}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    {/* Top row: Step number + Icon box */}
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`text-4xl font-extrabold leading-none tracking-[-0.03em] transition-colors duration-[1200ms] ease-in-out sm:text-[44px] ${
                          isActive ? "text-white" : "text-primary/35"
                        }`}
                      >
                        {step.stepNumber}
                      </span>

                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-all duration-[1200ms] ease-in-out ${
                          isActive
                            ? "border-white/25 bg-white/15 text-white"
                            : "border-white/10 bg-white/5 text-foreground/75"
                        }`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5"
                          strokeWidth={2}
                        />
                      </div>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-white sm:text-xl">
                      {step.title}
                    </h3>

                    <p
                      className={`card-paragraph mt-2.5 transition-colors duration-[1200ms] ease-in-out ${
                        isActive ? "text-white/90" : "text-foreground/55"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Footer label */}
                  <p
                    className={`mt-8 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors duration-[1200ms] ease-in-out sm:text-[11px] ${
                      isActive ? "text-white" : "text-primary/80"
                    }`}
                  >
                    {step.footerLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}