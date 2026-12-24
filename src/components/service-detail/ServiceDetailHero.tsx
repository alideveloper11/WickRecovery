import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import type { ServiceHeroData } from "@/data/serviceDetailData";

export interface ServiceDetailHeroProps {
  data: ServiceHeroData;
}

export default function ServiceDetailHero({ data }: ServiceDetailHeroProps) {
  return (
    <section
      aria-labelledby="service-detail-hero-heading"
      className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-[#070709] text-white lg:min-h-[620px]"
    >
      {/* Background Photo & Directional Scrims */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={data.image.src}
          alt={data.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/45"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-[760px]">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-black/65 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-xs sm:text-[11px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(230,26,36,0.9)]"
            />
            <span>{data.eyebrow}</span>
          </div>

          {/* Headline */}
          <h1
            id="service-detail-hero-heading"
            className="mt-5 text-[clamp(2.25rem,4.8vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
          >
            {data.titlePrefix}
            <br />
            <span className="text-primary">{data.titleHighlight}</span>
            {data.titleSuffix && (
              <>
                <br />
                {data.titleSuffix}
              </>
            )}
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[590px] text-sm leading-[1.7] text-white/80 sm:text-base lg:text-[17px]">
            {data.description}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              href={data.primaryButton.href}
              className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:border-white hover:bg-primary-hover"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              <span>{data.primaryButton.text}</span>
            </Link>

            <Link
              href={data.secondaryButton.href}
              className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-white/20 bg-[#12141A]/85 px-6 text-white backdrop-blur-xs transition-colors duration-200 hover:border-primary hover:bg-[#12141A]"
            >
              <span>{data.secondaryButton.text}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Bottom Check Highlights */}
          {data.highlights.length > 0 && (
            <ul className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-medium text-white/75 sm:text-[13px]">
              {data.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}