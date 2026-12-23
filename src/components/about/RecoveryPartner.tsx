import Image from "next/image";
import {
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  recoveryPartnerData,
  type PartnerFeatureIconName,
  type RecoveryPartnerData,
} from "@/data/recoveryPartner";

const iconMap: Record<PartnerFeatureIconName, LucideIcon> = {
  zap: Zap,
  shield: ShieldCheck,
  message: MessageSquare,
};

export interface RecoveryPartnerProps {
  data?: RecoveryPartnerData;
}

export default function RecoveryPartner({
  data = recoveryPartnerData,
}: RecoveryPartnerProps) {
  return (
    <section
      id="about-partner"
      aria-labelledby="recovery-partner-heading"
      className="mx-auto w-full bg-white px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Depot Image Card with Bottom Overlay */}
        <div className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0F1115] shadow-[0_14px_34px_rgba(16,24,40,0.1)]">
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/12]">
              <Image
                src={data.imageSrc}
                alt={data.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>

            {/* Bottom Caption Bar */}
            <div className="flex items-center justify-between gap-4 bg-[#111318] px-5 py-4 text-white sm:px-6 sm:py-5">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_rgba(230,26,36,0.7)]"
                />
                <div>
                  <h3 className="text-sm font-bold leading-snug text-white sm:text-[15px]">
                    {data.imageTitle}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/65 sm:text-[11px]">
                    {data.imageSubtitle}
                  </p>
                </div>
              </div>

              <Sparkles
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-primary"
                strokeWidth={2}
              />
            </div>
          </div>
        </div>

        {/* Right: Content, 3 Feature Cards & 3 Stat Boxes */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="recovery-partner-heading"
            className="mt-2.5 text-[clamp(1.9rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
          >
            {data.heading}
          </h2>

          <p className="mt-4 text-sm leading-[1.7] text-[#475467] sm:text-base">
            {data.description}
          </p>

          {/* 3 Feature Rows */}
          <div className="mt-8 space-y-4">
            {data.features.map((feature) => {
              const Icon = iconMap[feature.icon];

              return (
                <article
                  key={feature.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-colors duration-200 hover:border-primary/35 hover:bg-white sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-white text-primary shadow-[0_2px_6px_rgba(16,24,40,0.04)]">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </span>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#111827] sm:text-base">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-[1.6] text-[#475467] sm:text-sm">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3-Column Bottom Stats */}
          <dl className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
            {data.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-slate-200/80 bg-[#F4F7FB] px-3 py-4 text-center sm:px-4"
              >
                <dd
                  className={`text-lg font-extrabold tracking-[-0.02em] sm:text-2xl ${
                    stat.highlight ? "text-primary" : "text-[#111827]"
                  }`}
                >
                  {stat.value}
                </dd>
                <dt className="mt-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#667085] sm:text-[10px]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}