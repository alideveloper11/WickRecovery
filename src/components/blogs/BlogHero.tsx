import Image from "next/image";
import { BookOpen } from "lucide-react";
import type { BlogHeroData } from "@/data/blogData";

export interface BlogHeroProps {
  data: BlogHeroData;
}

export default function BlogHero({ data }: BlogHeroProps) {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="relative w-full overflow-hidden bg-[#070709] text-white mt-10"
    >
      {/* Background Image */}
      <Image
        src={data.imageSrc}
        alt={data.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />

      {/* Dark Gradient & Subtle Red Accent Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/80 to-[#070709]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-96 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-[780px]">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F87171] sm:text-xs">
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>{data.eyebrow}</span>
          </p>

          <h1
            id="blog-hero-heading"
            className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-black leading-[1.06] tracking-[-0.035em] text-white"
          >
            {data.titlePrefix}{" "}
            <span className="text-primary">{data.titleHighlight}</span>
          </h1>

          <p className="mt-4 max-w-[660px] text-sm leading-[1.7] text-white/80 sm:text-base lg:text-[17px]">
            {data.description}
          </p>
        </div>
      </div>
    </section>
  );
}