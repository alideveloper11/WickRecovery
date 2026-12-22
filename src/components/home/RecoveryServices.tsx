import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Route,
  ShieldAlert,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  recoveryServicesData,
  type RecoveryIconName,
  type RecoveryServiceItem,
} from "@/data/recoveryServices";

const iconMap: Record<RecoveryIconName, LucideIcon> = {
  car: CarFront,
  truck: Truck,
  shield: ShieldAlert,
  route: Route,
};

interface RecoveryServicesProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  services?: RecoveryServiceItem[];
}

export default function RecoveryServices({
  eyebrow = "WHAT WE DO",
  heading = "Recovery Services You Can Rely On",
  subtitle = "Comprehensive breakdown solutions and vehicle transport services tailored to your vehicle's specific operational needs.",
  ctaLabel = "Explore Our Services",
  ctaHref = "/services",
  services = recoveryServicesData,
}: RecoveryServicesProps) {
  return (
    <section
      aria-labelledby="recovery-services-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#101828]">
              <span
                aria-hidden="true"
                className="h-3.5 w-1 rounded-xs bg-primary"
              />
              <span>{eyebrow}</span>
            </p>

            <h2
              id="recovery-services-heading"
              className="mt-2.5 text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#101828]"
            >
              {heading}
            </h2>

            <p className="mt-3 max-w-[600px] text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#111111] px-5 text-sm font-semibold text-foreground transition-colors hover:bg-primary"
          >
            <span>{ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Responsive 3-column services grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(16,24,40,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(16,24,40,0.1)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Top-left red icon badge */}
                  <div className="absolute top-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-md bg-white text-primary shadow-sm ring-1 ring-black/5">
                    <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-[1.3] text-[#101828]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#475467]">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}