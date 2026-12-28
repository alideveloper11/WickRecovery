import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ShieldCheck, User } from "lucide-react";
import type { BlogArticleItem } from "@/data/blogData";

export interface BlogDetailHeroProps {
  article: BlogArticleItem;
}

export default function BlogDetailHero({ article }: BlogDetailHeroProps) {
  const badgeToneClass =
    article.categoryTone === "red"
      ? "bg-primary text-white"
      : "bg-white/15 text-white ring-1 ring-white/25";

  return (
    <section
      aria-labelledby="blog-detail-heading"
      className="relative w-full overflow-hidden bg-[#070709] text-white"
    >
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 h-72 w-[32rem] rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-10 pb-12 sm:px-6 lg:px-10 lg:pt-14 lg:pb-16">
        {/* Back Breadcrumb */}
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-white"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to All Guides</span>
        </Link>

        {/* Meta Row */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/75">
          <span
            className={`rounded px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] ${badgeToneClass}`}
          >
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
            <span>{article.date}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
            <span>{article.readTime}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Dispatcher Verified</span>
          </span>
        </div>

        {/* Title & Subtitle */}
        <h1
          id="blog-detail-heading"
          className="mt-4 max-w-[980px] text-[clamp(2rem,4.5vw,3.35rem)] font-black leading-[1.08] tracking-[-0.03em] text-white"
        >
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="mt-4 max-w-[780px] text-sm leading-[1.7] text-white/75 sm:text-base lg:text-lg">
            {article.subtitle}
          </p>
        )}

        {/* Author Strip */}
        {article.author && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <User aria-hidden="true" className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white sm:text-sm">
                {article.author.name}
              </p>
              <p className="text-[11px] text-white/65">{article.author.role}</p>
            </div>
          </div>
        )}

        {/* Cover Media */}
        <div className="relative mt-8 aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <Image
            src={article.imageSrc}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/55 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}