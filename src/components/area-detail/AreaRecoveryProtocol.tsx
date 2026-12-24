"use client";

import { useEffect, useRef, useState } from "react";
import type { AreaRecoveryProtocolData } from "@/data/areaDetailData";

export interface AreaRecoveryProtocolProps {
  data: AreaRecoveryProtocolData;
  stepIntervalMs?: number;
  pauseOnHover?: boolean;
}

export default function AreaRecoveryProtocol({
  data,
  stepIntervalMs = 2600,
  pauseOnHover = false,
}: AreaRecoveryProtocolProps) {
  const stepCount = data.steps.length;
  // Start on the last step (e.g. 03) to echo the reference frame, then cycle continuously
  const [activeIndex, setActiveIndex] = useState(
    stepCount > 0 ? stepCount - 1 : 0
  );
  const pausedRef = useRef(false);
  const intervalMs = data.stepIntervalMs ?? stepIntervalMs;

  useEffect(() => {
    if (stepCount <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      setActiveIndex((prev) => (prev + 1) % stepCount);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, stepCount]);

  return (
    <section
      aria-labelledby="area-recovery-protocol-heading"
      onMouseEnter={() => {
        if (pauseOnHover) pausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (pauseOnHover) pausedRef.current = false;
      }}
      className="w-full bg-[#F6F8FB] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="area-recovery-protocol-heading"
            className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-3 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Step Protocol Cards with Slow Red Border & Badge Chase */}
        <div className="mt-11 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {data.steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isTrailing =
              stepCount > 1 &&
              (index + 1) % stepCount === activeIndex;

            return (
              <article
                key={step.id}
                data-active={isActive ? "true" : "false"}
                className={`rounded-2xl border p-6 transition-[border-color,background-color,box-shadow] duration-700 ease-in-out sm:p-8 ${
                  isActive
                    ? "border-primary bg-[#FFF8F8] shadow-[0_14px_34px_rgba(230,26,36,0.12)]"
                    : isTrailing
                      ? "border-primary/25 bg-[#FCFAFA] shadow-[0_6px_20px_rgba(16,24,40,0.04)]"
                      : "border-slate-200/90 bg-white shadow-[0_4px_16px_rgba(16,24,40,0.03)]"
                }`}
              >
                {/* Number Badge */}
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-base font-extrabold tracking-tight transition-[background-color,color,box-shadow] duration-700 ease-in-out sm:h-13 sm:w-13 sm:text-lg ${
                    isActive
                      ? "bg-primary text-white shadow-[0_8px_20px_rgba(230,26,36,0.3)]"
                      : isTrailing
                        ? "bg-[#2A1417] text-white/90"
                        : "bg-[#0B0D11] text-white"
                  }`}
                >
                  {step.number}
                </div>

                {/* Step Eyebrow */}
                <p
                  className={`mt-6 text-[10.5px] font-bold uppercase tracking-[0.12em] transition-colors duration-700 ease-in-out sm:text-[11px] ${
                    isActive ? "text-primary" : "text-primary/85"
                  }`}
                >
                  {step.eyebrow}
                </p>

                {/* Step Title */}
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#111827] sm:text-xl">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="mt-2.5 text-xs leading-[1.7] text-[#475467] sm:text-[13.5px]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}