import {
  ClipboardCheck,
  KeyRound,
  MapPin,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type {
  RoadsideSafetyTipsData,
  SafetyTipBadgeTone,
  SafetyTipIconName,
} from "@/data/blogData";

const tipIconMap: Record<SafetyTipIconName, LucideIcon> = {
  "triangle-alert": TriangleAlert,
  "key-round": KeyRound,
  "map-pin": MapPin,
  "clipboard-check": ClipboardCheck,
};

const badgeToneClasses: Record<SafetyTipBadgeTone, string> = {
  rose: "bg-[#FEE2E2] text-primary",
  dark: "bg-[#0B0D11] text-white",
  slate: "bg-[#EEF2F6] text-[#1E293B]",
  red: "bg-primary text-white",
};

export interface RoadsideSafetyTipsProps {
  data: RoadsideSafetyTipsData;
}

export default function RoadsideSafetyTips({ data }: RoadsideSafetyTipsProps) {
  return (
    <section
      aria-labelledby="roadside-safety-tips-heading"
      className="w-full bg-[#F6F8FB] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[780px]">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-[2px] bg-primary"
            />
            <span>{data.eyebrow}</span>
          </p>

          <h2
            id="roadside-safety-tips-heading"
            className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.title}
          </h2>

          <p className="mt-2 text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 4-Column Responsive Safety Cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {data.tips.map((tip) => {
            const Icon = tipIconMap[tip.icon];

            return (
              <article
                key={tip.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_18px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_28px_rgba(16,24,40,0.07)]"
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${badgeToneClasses[tip.badgeTone]}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4.5 w-4.5"
                      strokeWidth={2.2}
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold leading-snug tracking-[-0.015em] text-[#111827]">
                    {tip.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-[1.7] text-[#475467] sm:text-[13.5px]">
                    {tip.description}
                  </p>
                </div>

                <p className="mt-7 text-[10.5px] font-bold uppercase tracking-[0.12em] text-primary">
                  {tip.ruleLabel}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}