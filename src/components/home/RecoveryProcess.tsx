"use client";

import { useEffect, useRef, useState } from "react";
import {
  ClipboardCheck,
  Navigation,
  PhoneCall,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  recoveryProcessData,
  type ProcessIconName,
  type RecoveryProcessStep,
} from "@/data/recoveryProcess";

const iconMap: Record<ProcessIconName, LucideIcon> = {
  phone: PhoneCall,
  clipboard: ClipboardCheck,
  navigation: Navigation,
};

interface RecoveryProcessProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  steps?: RecoveryProcessStep[];
  dwellMs?: number;
  segmentTravelMs?: number;
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export default function RecoveryProcess({
  eyebrow = "PROCEDURAL EXECUTION",
  heading = "How Our Recovery Process Works",
  subtitle = "A structured 3-step roadside coordination designed to eliminate stress and guarantee passenger safety.",
  steps = recoveryProcessData,
  dwellMs = 1500,
  segmentTravelMs = 1600,
}: RecoveryProcessProps) {
const [activeIndex, setActiveIndex] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [truckVisible, setTruckVisible] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const overrideTargetRef = useRef<number | null>(null);

  useEffect(() => {
    if (steps.length <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const segmentCount = steps.length - 1;
    let rafId = 0;
    let currentIndex = 0;
    let nextIndex = 1;
    let phase: "dwell" | "travel" | "wrap-out" | "wrap-in" = "dwell";
    let phaseStart = performance.now();

    const applyTruckPosition = (progressIndex: number) => {
      const trackEl = trackRef.current;
      const truckEl = truckRef.current;
      if (!trackEl || !truckEl) return;

      const width = trackEl.clientWidth;
      const ratio = Math.max(0, Math.min(1, progressIndex / segmentCount));
      const x = ratio * width;
      truckEl.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    applyTruckPosition(0);

    const tick = (now: number) => {
      if (overrideTargetRef.current !== null) {
        currentIndex = overrideTargetRef.current;
        nextIndex = (currentIndex + 1) % steps.length;
        phase = "dwell";
        phaseStart = now;
        overrideTargetRef.current = null;
        setActiveIndex(currentIndex);
        setIsDriving(false);
        setTruckVisible(true);
        applyTruckPosition(currentIndex);
      }

      const elapsed = now - phaseStart;

      if (phase === "dwell") {
        applyTruckPosition(currentIndex);

        if (elapsed >= dwellMs) {
          if (currentIndex === steps.length - 1) {
            // At checkpoint 03: fade out instead of reversing backwards
            phase = "wrap-out";
            phaseStart = now;
            setIsDriving(false);
            setTruckVisible(false);
          } else {
            nextIndex = currentIndex + 1;
            phase = "travel";
            phaseStart = now;
            setIsDriving(true);
          }
        }
      } else if (phase === "wrap-out") {
        if (elapsed >= 220) {
          // Snap silently to checkpoint 01 while hidden, then fade back in
          currentIndex = 0;
          nextIndex = 1;
          applyTruckPosition(0);
          setActiveIndex(0);
          setTruckVisible(true);
          phase = "wrap-in";
          phaseStart = now;
        }
      } else if (phase === "wrap-in") {
        if (elapsed >= 220) {
          phase = "dwell";
          phaseStart = now;
        }
      } else {
        const t = Math.min(1, elapsed / segmentTravelMs);
        const eased = easeInOutSine(t);
        const interpolated = currentIndex + (nextIndex - currentIndex) * eased;

        applyTruckPosition(interpolated);

        if (t >= 1) {
          currentIndex = nextIndex;
          phase = "dwell";
          phaseStart = now;
          setActiveIndex(currentIndex);
          setIsDriving(false);
          applyTruckPosition(currentIndex);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      applyTruckPosition(currentIndex);
    };

    window.addEventListener("resize", handleResize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [steps.length, dwellMs, segmentTravelMs]);

  const handleSelectStep = (index: number) => {
    overrideTargetRef.current = index;
    setActiveIndex(index);
    setIsDriving(false);
  };

  return (
    <section
      aria-labelledby="recovery-process-heading"
      className="mx-auto w-full bg-secondary px-6 py-14 text-foreground lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[680px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h2
            id="recovery-process-heading"
            className="mt-2.5 text-[clamp(1.9rem,3.8vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
          >
            {heading}
          </h2>
          <p className="mt-3 max-w-[580px] text-sm leading-[1.65] text-foreground/75 sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Animated Truck Track (Desktop/Tablet) */}
        <div className="relative mx-auto mt-14 hidden max-w-[1160px] items-center md:flex">
          <div ref={trackRef} className="relative flex w-full items-center">
            {/* Dashed red & charcoal track */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-[repeating-linear-gradient(to_right,var(--color-primary)_0_12px,transparent_12px_18px,#262930_18px_30px)]"
            />

            {/* Checkpoint rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-between"
            >
              {steps.map((step, idx) => {
                const isReached = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <div
                    key={step.id}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 bg-secondary transition-all duration-300 ${
                      isCurrent
                        ? "scale-115 border-primary shadow-[0_0_16px_rgba(230,26,36,0.85)]"
                        : isReached
                          ? "border-primary/85"
                          : "border-primary/50"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                        isCurrent ? "bg-primary" : "bg-transparent"
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Moving recovery truck (direct GPU transform on trackRef width) */}
            <div
                ref={truckRef}
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 left-0 z-20 -translate-y-[72%] will-change-transform transition-opacity duration-200 ${
                    truckVisible ? "opacity-100" : "opacity-0"
                }`}
            >
              <div
                className={`relative -translate-x-1/2 flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-foreground shadow-[0_10px_28px_rgba(230,26,36,0.55)] ring-2 ring-white/15 transition-transform duration-200 ${
                  isDriving ? "scale-[1.04]" : "scale-100"
                }`}
              >
                <Truck className="h-7 w-7 shrink-0" strokeWidth={2.2} />
                <span className="text-[11px] font-extrabold tracking-wider uppercase">
                  {steps[activeIndex]?.stepNumber ?? "01"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-11 md:grid-cols-3 lg:gap-7">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isActive = index === activeIndex;

            return (
              <article
                key={step.id}
                onClick={() => handleSelectStep(index)}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border p-7 transition-all duration-300 ${
                  isActive
                    ? "border-primary/70 bg-[#12141A] shadow-[0_14px_32px_rgba(230,26,36,0.14)]"
                    : "border-white/10 bg-[#0E1015] hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md text-xs font-extrabold tracking-tight transition-colors duration-300 ${
                        isActive
                          ? "bg-primary text-foreground shadow-[0_4px_14px_rgba(230,26,36,0.4)]"
                          : "bg-primary/90 text-foreground"
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-primary"
                      strokeWidth={2}
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-foreground/75">
                    {step.description}
                  </p>
                </div>

                <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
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