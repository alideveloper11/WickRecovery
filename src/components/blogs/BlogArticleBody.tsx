"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ListChecks,
  PhoneCall,
  Share2,
  Check,
} from "lucide-react";
import type { BlogArticleItem } from "@/data/blogData";

export interface BlogArticleBodyProps {
  article: BlogArticleItem;
}

export default function BlogArticleBody({ article }: BlogArticleBodyProps) {
  const sections = article.sections ?? [];
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.1 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Main Editorial Column */}
        <article className="min-w-0 lg:col-span-8">
          {/* Key Takeaways Box */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="rounded-2xl border border-slate-200/90 bg-[#F6F8FB] p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                <ListChecks aria-hidden="true" className="h-4 w-4" />
                <span>Key Takeaways</span>
              </p>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1F2937]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sections */}
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
              >
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-[#111827] sm:text-[1.75rem]">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15px] leading-[1.8] text-[#374151] sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5 rounded-xl border border-slate-200/70 bg-[#FAFBFC] p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div
                    className={`mt-5 rounded-xl border p-5 ${
                      section.callout.tone === "warning"
                        ? "border-primary/30 bg-[#FFF5F5] text-[#7F1D1D]"
                        : "border-slate-200 bg-[#F8FAFC] text-[#1E293B]"
                    }`}
                  >
                    <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em]">
                      {section.callout.tone === "warning" ? (
                        <AlertTriangle
                          aria-hidden="true"
                          className="h-4 w-4 text-primary"
                        />
                      ) : (
                        <Info
                          aria-hidden="true"
                          className="h-4 w-4 text-[#0F172A]"
                        />
                      )}
                      <span>{section.callout.title}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Share & Navigation Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#111827] transition-colors hover:border-primary hover:text-primary sm:text-sm"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 aria-hidden="true" className="h-4 w-4" />
                  <span>Copy Article Link</span>
                </>
              )}
            </button>

            <Link
              href="/areas/greater-london"
              className="text-xs font-bold text-primary hover:underline sm:text-sm"
            >
              View Greater London Coverage →
            </Link>
          </div>
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            {sections.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_rgba(16,24,40,0.04)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                  In This Guide
                </p>
                <ul className="mt-3.5 space-y-1.5">
                  {sections.map((section) => {
                    const isActive = section.id === activeId;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={`block rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-[#475467] hover:bg-slate-100 hover:text-[#111827]"
                          }`}
                        >
                          {section.heading}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            {/* 24/7 Dispatch Card */}
            <div className="rounded-2xl bg-[#070709] p-6 text-white shadow-[0_14px_34px_rgba(7,7,9,0.2)]">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F87171]">
                24/7 Priority Dispatch
              </p>
              <h3 className="mt-2 text-xl font-extrabold leading-snug">
                Stranded Right Now?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                Speak directly with a recovery controller for fixed pricing and
                live tilt-tray ETA tracking.
              </p>
              <a
                href="tel:01375 531355"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-95"
              >
                <PhoneCall aria-hidden="true" className="h-4 w-4" />
                <span>Call 01375 531355</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}