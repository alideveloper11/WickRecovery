import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

export interface ExcellenceFeature {
  id: string;
  title: string;
  description: string;
}

export interface ExcellenceOverlayBadge {
  label: string;
  description: string;
}

export interface RecoveryExcellenceProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  overlayBadge?: ExcellenceOverlayBadge;
  features?: ExcellenceFeature[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_EXCELLENCE_DATA = {
  eyebrow: "EXCELLENCE IN RECOVERY",
  heading: "Recovery You Can Depend On, Every Single Time",
  subtitle:
    "We treat every vehicle with uncompromising care. Whether handling a family hatchback, an electric crossover, or a high-value collector car, our equipment is purpose-built to eliminate stress and prevent bodywork scuffs.",
  imageSrc: "/images/home/recovery-excellence.jpg",
  imageAlt:
    "WickRecovery technician securing a silver car wheel with ratchet straps prior to loading",
  overlayBadge: {
    label: "CERTIFIED OPERATORS",
    description:
      "Fully accredited recovery team with round-the-clock emergency dispatch capabilities.",
  },
  features: [
    {
      id: "rapid-dispatch",
      title: "Rapid Dispatch Coordination",
      description:
        "Live telemetry routing algorithms match the closest available flatbed to your exact breakdown coordinate.",
    },
    {
      id: "low-approach-bedding",
      title: "Specialized Low-Approach Bedding",
      description:
        "Gentle angle hydraulic recovery beds specifically safe for performance cars, splitters, and low ground clearance.",
    },
    {
      id: "comprehensive-insurance",
      title: "Comprehensive Insurance Cover",
      description:
        "Total transit protection up to £250,000 as standard with complete mechanical liability assurance.",
    },
    {
      id: "passenger-comfort",
      title: "Passenger Comfort First",
      description:
        "Clean, heated twin-cab passenger seats ensure you and your passengers travel safely alongside your vehicle.",
    },
  ] satisfies ExcellenceFeature[],
  ctaLabel: "Contact us",
  ctaHref: "/contact",
};

export default function RecoveryExcellence({
  eyebrow = DEFAULT_EXCELLENCE_DATA.eyebrow,
  heading = DEFAULT_EXCELLENCE_DATA.heading,
  subtitle = DEFAULT_EXCELLENCE_DATA.subtitle,
  imageSrc = DEFAULT_EXCELLENCE_DATA.imageSrc,
  imageAlt = DEFAULT_EXCELLENCE_DATA.imageAlt,
  overlayBadge = DEFAULT_EXCELLENCE_DATA.overlayBadge,
  features = DEFAULT_EXCELLENCE_DATA.features,
  ctaLabel = DEFAULT_EXCELLENCE_DATA.ctaLabel,
  ctaHref = DEFAULT_EXCELLENCE_DATA.ctaHref,
}: RecoveryExcellenceProps) {
  return (
    <section
      aria-labelledby="recovery-excellence-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Photo + floating dark certification card */}
          <div className="relative pb-10 sm:pb-8 lg:col-span-5 lg:pb-0">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-slate-900 shadow-[0_12px_32px_rgba(16,24,40,0.08)]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>

            <div className="relative z-10 -mt-10 ml-auto w-[90%] max-w-[300px] rounded-lg bg-[#0B0B0D] p-5 text-foreground shadow-[0_16px_36px_rgba(0,0,0,0.22)] ring-1 ring-white/10 sm:absolute sm:right-5 sm:-bottom-6 sm:mt-0 sm:ml-0">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-foreground">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={2.2}
                />
                <span>{overlayBadge.label}</span>
              </div>
              <p className="mt-2 text-xs leading-[1.6] text-foreground/80">
                {overlayBadge.description}
              </p>
            </div>
          </div>

          {/* Right column: Copy, feature list, and CTA */}
          <div className="lg:col-span-7 lg:pl-4">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-primary sm:text-xs">
              <span
                aria-hidden="true"
                className="h-3.5 w-1 rounded-xs bg-primary"
              />
              <span>{eyebrow}</span>
            </p>

            <h2
              id="recovery-excellence-heading"
              className="mt-3 max-w-[600px] text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>

            <p className="mt-4 max-w-[620px] text-sm leading-[1.7] text-[#475467] sm:text-base">
              {subtitle}
            </p>

            <ul className="mt-7 space-y-5">
              {features.map((feature) => (
                <li key={feature.id} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold leading-[1.35] text-[#111827]">
                      {feature.title}
                    </h3>
                    <p className="mt-1 max-w-[560px] text-sm leading-[1.6] text-[#475467]">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href={ctaHref}
              className="mt-8 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-[6px] bg-[#0B0B0D] px-6 text-sm font-semibold text-foreground transition-colors hover:bg-primary"
            >
              <span>{ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}