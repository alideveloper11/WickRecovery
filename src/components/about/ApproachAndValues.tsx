import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  MessageSquare,
  Smile,
  type LucideIcon,
} from "lucide-react";
import {
  approachAndValuesData,
  type ApproachAndValuesData,
  type ApproachIconName,
} from "@/data/approachAndValues";

const iconMap: Record<ApproachIconName, LucideIcon> = {
  briefcase: Briefcase,
  "alert-triangle": AlertTriangle,
  "message-square": MessageSquare,
  smile: Smile,
};

export interface ApproachAndValuesProps {
  data?: ApproachAndValuesData;
}

export default function ApproachAndValues({
  data = approachAndValuesData,
}: ApproachAndValuesProps) {
  return (
    <section
      aria-labelledby="approach-values-heading"
      className="w-full bg-[#F6F8FB] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[760px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="approach-values-heading"
            className="mt-2.5 text-[clamp(2rem,3.8vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.heading}
          </h2>

          <p className="mt-3 max-w-[600px] text-sm leading-[1.65] text-[#475467] sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* 4-Column Responsive Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {data.items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_30px_rgba(16,24,40,0.08)] sm:p-7"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2F6] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </span>

                  <h3 className="mt-6 text-lg font-bold leading-snug tracking-[-0.015em] text-[#111827] transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#475467] sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-8 inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-[10.5px] font-bold uppercase tracking-[0.09em] text-primary transition-colors hover:text-primary-hover sm:text-[11px]"
                >
                  <span>{item.footerLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}