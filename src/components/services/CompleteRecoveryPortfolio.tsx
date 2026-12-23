import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Container,
  Gauge,
  LifeBuoy,
  Route,
  ShieldAlert,
  Siren,
  Truck,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  completeRecoveryPortfolioData,
  type CompleteRecoveryServiceItem,
  type PortfolioIconName,
} from "@/data/completeRecoveryPortfolio";

const iconMap: Record<PortfolioIconName, LucideIcon> = {
  truck: Truck,
  "shield-alert": ShieldAlert,
  siren: Siren,
  container: Container,
  route: Route,
  gauge: Gauge,
  wrench: Wrench,
  warehouse: Warehouse,
  "life-buoy": LifeBuoy,
};

export interface CompleteRecoveryPortfolioProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  services?: CompleteRecoveryServiceItem[];
}

export default function CompleteRecoveryPortfolio({
  eyebrow = "STANDARD OF EXCELLENCE",
  heading = "Complete Recovery Services Portfolio",
  subtitle = "Engineered response systems operating 24/7 across motorways, urban bottlenecks, rural country lanes, and private garages.",
  services = completeRecoveryPortfolioData,
}: CompleteRecoveryPortfolioProps) {
  return (
    <section
      aria-labelledby="complete-portfolio-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[1000px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h2
            id="complete-portfolio-heading"
            className="mt-2.5 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827] lg:whitespace-nowrap"
          >
            {heading}
          </h2>
          <p className="mt-2.5 max-w-[740px] text-sm leading-[1.65] text-[#475467] sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* 9-Card Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            const href = `/services/${service.slug}`;
            const isRedBadge = service.badgeTone === "red";

            return (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_14px_30px_rgba(16,24,40,0.09)]"
              >
                {/* Card Media */}
                <Link
                  href={href}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-secondary"
                >
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <span
                    className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-foreground ${
                      isRedBadge
                        ? "bg-primary shadow-[0_4px_12px_rgba(230,26,36,0.45)]"
                        : "bg-secondary/85 backdrop-blur-xs"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isRedBadge ? "bg-white" : "bg-primary"
                      }`}
                    />
                    <span>{service.badgeText}</span>
                  </span>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold leading-snug text-[#111827] transition-colors group-hover:text-primary sm:text-[19px]">
                        <Link href={href}>{service.title}</Link>
                      </h3>
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#475467] transition-colors group-hover:text-primary"
                        strokeWidth={2}
                      />
                    </div>

                    <p className="card-paragraph mt-2.5 text-[#475467]">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={href}
                      className="cta-label inline-flex items-center gap-1.5 text-primary transition-colors hover:text-primary-hover"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>

                    <span className="shrink-0 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.06em] text-[#667085]">
                      {service.metaLabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}