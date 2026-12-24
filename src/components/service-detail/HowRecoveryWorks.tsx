"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  ClipboardList,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type {
  HowRecoveryWorksData,
  RecoveryStepIconName,
} from "@/data/serviceDetailData";

const iconMap: Record<RecoveryStepIconName, LucideIcon> = {
  phone: Phone,
  "clipboard-list": ClipboardList,
  "arrow-left-right": ArrowLeftRight,
};

export interface HowRecoveryWorksProps {
  data: HowRecoveryWorksData;
  stepIntervalMs?: number;
  pauseOnHover?: boolean;
}

export default function HowRecoveryWorks({
  data,
  stepIntervalMs = 1800,
  pauseOnHover = false,
}: HowRecoveryWorksProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);
  const stepCount = data.steps.length;

  useEffect(() => {
    if (stepCount <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      setActiveIndex((prev) => (prev + 1) % stepCount);
    }, stepIntervalMs);

    return () => window.clearInterval(timer);
  }, [stepCount, stepIntervalMs]);

  return (
    <section
      aria-labelledby="how-recovery-works-heading"
      onMouseEnter={() => {
        if (pauseOnHover) pausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (pauseOnHover) pausedRef.current = false;
      }}
      className="w-full bg-[#070709] px-6 py-16 text-white lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="how-recovery-works-heading"
            className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
          >
            {data.title}
          </h2>

          <p className="mt-3 text-sm leading-[1.65] text-white/70 sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Step Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {data.steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isActive = index === activeIndex;

            return (
              <article
                key={step.id}
                data-active={isActive ? "true" : "false"}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-7 transition-[border-color,box-shadow,background-color] duration-300 ease-out sm:p-8 ${
                  isActive
                    ? "border-white bg-[#14171D] shadow-[0_0_24px_rgba(255,255,255,0.16)]"
                    : "border-white/10 bg-[#101216]"
                }`}
              >
                <div>
                  {/* Top Row: Step Number + Icon Tile */}
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`text-4xl font-extrabold leading-none tracking-[-0.04em] transition-colors duration-300 sm:text-[42px] ${
                        isActive ? "text-white" : "text-white/30"
                      }`}
                    >
                      {step.number}
                    </span>

                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isActive
                          ? "border-primary bg-primary text-white"
                          : "border-primary/35 bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                        strokeWidth={2}
                      />
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <h3 className="mt-8 text-xl font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-[22px]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-white/70">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Action / Status Link */}
                <div className="mt-8 pt-2">
                  {step.actionHref ? (
                    <Link
                      href={step.actionHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors duration-200 hover:text-primary-hover sm:text-[13px]"
                    >
                      <span>{step.actionLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary sm:text-[13px]">
                      <span>{step.actionLabel}</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}