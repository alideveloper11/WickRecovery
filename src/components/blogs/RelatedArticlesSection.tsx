import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogArticleItem } from "@/data/blogData";

export interface RelatedArticlesSectionProps {
  articles: BlogArticleItem[];
}

export default function RelatedArticlesSection({
  articles,
}: RelatedArticlesSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="related-articles-heading"
      className="w-full border-t border-slate-200/80 bg-[#F6F8FB] px-4 py-14 sm:px-6 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
              Continue Reading
            </p>
            <h2
              id="related-articles-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] text-[#111827] sm:text-3xl"
            >
              More Roadside & Recovery Guides
            </h2>
          </div>

          <Link
            href="/blogs"
            className="text-xs font-bold text-[#111827] hover:text-primary sm:text-sm"
          >
            View All Articles →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_4px_18px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40"
            >
              <Link
                href={`/blogs/${item.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0D0F14]"
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded bg-[#0B0D11]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                  {item.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-[11.5px] font-medium text-[#64748B]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{item.readTime}</span>
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold leading-snug text-[#111827] group-hover:text-primary">
                    <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475467]">
                    {item.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blogs/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] group-hover:text-primary"
                >
                  <span>Read Article</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}