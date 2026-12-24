import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  CreditCard,
  Phone,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import type {
  ServiceCommitmentIconName,
  WhyMotoristsRelyOnUsData,
} from "@/data/serviceDetailData";

const iconMap: Record<ServiceCommitmentIconName, LucideIcon> = {
  clock: Clock,
  shield: Shield,
  users: Users,
  "credit-card": CreditCard,
};

export interface WhyMotoristsRelyOnUsProps {
  data: WhyMotoristsRelyOnUsData;
}

export default function WhyMotoristsRelyOnUs({
  data,
}: WhyMotoristsRelyOnUsProps) {
  return (
    <section
      aria-labelledby="why-motorists-rely-heading"
      className="w-full bg-[#F6F8FB] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-7 lg:grid-cols-[minmax(0,1.52fr)_minmax(0,1fr)] lg:gap-8 xl:gap-10">
        {/* Left Column: Header + 2x2 Commitment Cards */}
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              {data.eyebrow}
            </p>

            <h2
              id="why-motorists-rely-heading"
              className="mt-2.5 max-w-[700px] text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {data.title}
            </h2>

            <p className="mt-3 max-w-[660px] text-sm leading-[1.65] text-[#475467] sm:text-base">
              {data.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {data.commitments.map((item) => {
              const Icon = iconMap[item.icon];

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-start rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_rgba(16,24,40,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_12px_28px_rgba(16,24,40,0.07)] sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </span>

                  <h3 className="mt-5 text-base font-extrabold leading-snug text-[#111827] sm:text-[17px]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.65] text-[#475467] sm:text-[13.5px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: Full-Height Dark Roadside Safety Notice Panel */}
        <aside
          aria-labelledby="roadside-safety-notice-heading"
          className="flex h-full min-w-0 flex-col justify-between rounded-2xl bg-[#070B12] p-6 text-white shadow-[0_18px_40px_rgba(7,11,18,0.22)] sm:p-8 lg:p-9"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-primary sm:text-[11px]">
              <AlertTriangle
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              />
              <span>{data.safetyNotice.eyebrow}</span>
            </div>

            <h3
              id="roadside-safety-notice-heading"
              className="mt-3 text-xl font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-2xl lg:text-[26px]"
            >
              {data.safetyNotice.title}
            </h3>

            <ul className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
              {data.safetyNotice.rules.map((rule) => (
                <li
                  key={rule.id}
                  className="flex items-start gap-3 text-xs leading-[1.65] text-white/75 sm:text-[13.5px] lg:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>
                    <strong className="font-bold text-white">
                      {rule.lead}:
                    </strong>{" "}
                    {rule.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <Link
              href={data.safetyNotice.ctaHref}
              className="cta-label inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:bg-primary-hover"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              <span>{data.safetyNotice.ctaLabel}</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}