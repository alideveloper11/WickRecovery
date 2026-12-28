"use client";

import { useState } from "react";
import { ArrowUpRight, PhoneCall, X } from "lucide-react";

export interface EmergencyCallWidgetProps {
  phoneDisplay?: string;
  phoneHref?: string;
  badgeNumber?: string;
  badgeUnit?: string;
  eyebrow?: string;
  headline?: string;
  subtext?: string;
}

export default function EmergencyCallWidget({
  phoneDisplay = "01375 531355",
  phoneHref = "tel:01375531355",
  badgeNumber = "5",
  badgeUnit = "MIN",
  eyebrow = "Have an emergency?",
  headline = "Guaranteed response",
  subtext = "Within 5 minutes",
}: EmergencyCallWidgetProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <div className="fixed right-4 bottom-4 z-50 motion-safe:animate-[widgetFloat_4.2s_ease-in-out_infinite] sm:right-6 sm:bottom-6">
        <button
          type="button"
          onClick={() => setDismissed(false)}
          aria-label="Restore emergency dispatch widget"
          className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-primary text-white shadow-[0_14px_34px_rgba(230,26,36,0.45)] transition-transform duration-200 hover:scale-105 hover:bg-primary-hover active:scale-95"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-xl border border-primary/50 motion-safe:animate-[radarPulse_2.4s_ease-out_infinite]"
          />
          <PhoneCall
            aria-hidden="true"
            className="relative z-10 h-6 w-6 motion-safe:animate-[phoneRing_4.5s_ease-in-out_infinite]"
          />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="24/7 Emergency Call Dispatch"
      className="fixed right-4 bottom-4 z-50 max-w-[calc(100vw-2rem)] motion-safe:animate-[widgetFloat_4.6s_ease-in-out_infinite] hover:[animation-play-state:paused] sm:right-6 sm:bottom-6"
    >
      <div className="relative flex items-stretch overflow-visible rounded-xl border border-white/15 bg-[#070709]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.62)] backdrop-blur-md">
        {/* Continuous auto-sweep sheen clipped inside the card */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
        >
          <span className="block h-full w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent motion-safe:animate-[cardSheen_5.5s_ease-in-out_infinite]" />
        </span>

        {/* Main clickable dispatch strip */}
        <a
          href={phoneHref}
          aria-label={`Call ${phoneDisplay} — ${headline}`}
          className="group relative z-10 flex items-center gap-3 pr-3"
        >
          {/* Left SLA block matching site radius */}
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-primary/40 bg-primary/15 text-primary">
            <span className="text-[15px] font-black leading-none tabular-nums">
              {badgeNumber}
            </span>
            <span className="mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/85">
              {badgeUnit}
            </span>
          </div>

          {/* Center copy */}
          <div className="min-w-0 leading-tight">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-white/65">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-ping motion-safe:[animation-duration:2.2s]"
              />
              <span className="truncate">{eyebrow}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[13px] font-extrabold tracking-[-0.01em] text-white sm:text-sm">
              <span className="truncate">{headline}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-white/80 tabular-nums">
              {subtext} · {phoneDisplay}
            </p>
          </div>
        </a>

        {/* Docked right call button matching header CTA radius */}
        <div className="relative z-10 flex shrink-0 items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 rounded-lg border border-primary/50 motion-safe:animate-[radarPulse_2.4s_ease-out_infinite]"
          />
          <a
            href={phoneHref}
            aria-label={`Emergency call ${phoneDisplay}`}
            className="group relative flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white shadow-[0_10px_24px_rgba(230,26,36,0.4)] transition-colors duration-200 hover:bg-primary-hover active:scale-95"
          >
            <PhoneCall
              aria-hidden="true"
              className="h-5 w-5 motion-safe:animate-[phoneRing_4.5s_ease-in-out_infinite]"
            />
          </a>
        </div>

        {/* Minimize button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Minimize emergency call widget"
          className="absolute -top-2 -right-2 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-[#070709] text-white/75 transition-colors hover:bg-white hover:text-[#070709]"
        >
          <X aria-hidden="true" className="h-3 w-3" />
        </button>
      </div>
    </aside>
  );
}