"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqData, type FaqItem } from "@/data/faqs";

export interface FaqSectionProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  items?: FaqItem[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  sectionClassName?: string;
}

export default function FaqSection({
  eyebrow = "CLEAR GUIDANCE",
  heading = "Frequently Asked Questions",
  subtitle = "Everything you need to know about roadside recovery protocols, pricing, and vehicle transport.",
  items = faqData,
  defaultOpenId = "information-required",
  allowMultiple = false,
  sectionClassName = "bg-[#F8F9FB]",
}: FaqSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() => {
    if (!defaultOpenId) return [];
    const exists = items.some((item) => item.id === defaultOpenId);
    return exists ? [defaultOpenId] : items[0] ? [items[0].id] : [];
  });

  const handleToggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);

      if (allowMultiple) {
        return isOpen ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }

      return isOpen ? [] : [id];
    });
  };

  return (
    <section
      aria-labelledby="faq-section-heading"
      className={`mx-auto w-full px-6 py-10 lg:px-10 ${sectionClassName}`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-[960px]">
          {/* Header */}
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id="faq-section-heading"
              className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111827]"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.65] text-[#475467] sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Accordion List */}
          <div className="mt-9 space-y-3.5">
            {items.map((item) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl bg-white transition-all duration-200 ${
                    isOpen
                      ? "border border-[#111827] shadow-[0_8px_24px_rgba(16,24,40,0.06)]"
                      : "border border-slate-300/90 hover:border-slate-400"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-6"
                  >
                    <span className="text-[15px] font-bold leading-[1.4] text-[#111827] sm:text-[17px]">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-primary transition-transform duration-200"
                    >
                      {isOpen ? (
                        <Minus className="h-5 w-5" strokeWidth={2.4} />
                      ) : (
                        <Plus className="h-5 w-5" strokeWidth={2.4} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pt-0 pb-5 text-sm leading-[1.7] text-[#475467] sm:px-6 sm:pb-6 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}