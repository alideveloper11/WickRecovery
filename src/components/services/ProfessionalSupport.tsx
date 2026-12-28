import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  Phone,
  Radio,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  professionalSupportData,
  type ProfessionalSupportFeature,
  type SupportFeatureIconName,
} from "@/data/professionalSupport";

const iconMap: Record<SupportFeatureIconName, LucideIcon> = {
  layers: Layers,
  compass: Compass,
  truck: Truck,
  radio: Radio,
};

export interface ProfessionalSupportProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  badgeTitle?: string;
  badgeSubtitle?: string;
  features?: ProfessionalSupportFeature[];
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function ProfessionalSupport({
  eyebrow = "ENGINEERED RELIABILITY",
  heading = "Professional Support When You Need It",
  subtitle = "When an unexpected breakdown occurs, you need more than just a tow truck. You need prompt communication, clinical equipment safety, and a courteous professional who takes complete charge of the situation.",
  imageSrc = "/images/services/professional-support.jpg",
  imageAlt = "Wick Recovery operator securing a vehicle wheel strap on a flatbed",
  badgeTitle = "IVR Certified Team",
  badgeSubtitle = "Institute of Vehicle Recovery Compliant",
  features = professionalSupportData,
  primaryLabel = "Contact us",
  primaryHref = "/contact",
  secondaryLabel = "Call for Recovery",
  secondaryHref = "tel:01375 531355",
}: ProfessionalSupportProps) {
  return (
    <section
      aria-labelledby="professional-support-heading"
      className="mx-auto w-full bg-[#F8F9FB] px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Image + Floating IVR Badge */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-secondary shadow-[0_12px_32px_rgba(16,24,40,0.08)] sm:aspect-[16/11]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />

              {/* Floating Certified Badge */}
              <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-lg border border-white/10 bg-[#12141A]/95 px-4 py-3 text-foreground shadow-lg backdrop-blur-xs sm:right-auto sm:left-4 sm:max-w-[330px]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-5 w-5"
                    strokeWidth={2.2}
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    {badgeTitle}
                  </p>
                  <p className="truncate text-xs text-foreground/65">
                    {badgeSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy + 2x2 Grid + CTAs */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="professional-support-heading"
              className="mt-2.5 max-w-[620px] text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-3.5 max-w-[640px] text-sm leading-[1.68] text-[#475467] sm:text-base">
              {subtitle}
            </p>

            {/* 2x2 Feature Grid */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = iconMap[feature.icon];

                return (
                  <div key={feature.id} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4"
                        strokeWidth={2.2}
                      />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold leading-snug text-[#111827] sm:text-base">
                        {feature.title}
                      </h3>
                      <p className="card-paragraph mt-1.5 text-[#475467]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href={secondaryHref}
                className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-5 text-white transition-colors duration-200 hover:border-secondary hover:bg-primary-hover"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                <span>{secondaryLabel}</span>
              </Link>

              <Link
                href={primaryHref}
                className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-secondary bg-secondary px-5 text-white transition-colors duration-200 hover:border-primary hover:bg-[#1A1E26]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}