import Link from "next/link";
import {
  ArrowRight,
  IdCard,
  Images,
  Map,
  type LucideIcon,
} from "lucide-react";
import {
  quickNavigationData,
  type QuickNavIconName,
  type QuickNavigationItem,
} from "@/data/quickNavigation";

const iconMap: Record<QuickNavIconName, LucideIcon> = {
  map: Map,
  gallery: Images,
  badge: IdCard,
};

export interface QuickNavigationProps {
  eyebrow?: string;
  heading?: string;
  items?: QuickNavigationItem[];
}

export default function QuickNavigation({
  eyebrow = "QUICK NAVIGATION",
  heading = "Looking for Something Specific?",
  items = quickNavigationData,
}: QuickNavigationProps) {
  return (
    <section
      aria-labelledby="quick-navigation-heading"
      className="mx-auto w-full bg-white px-6 py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="max-w-[700px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h2
            id="quick-navigation-heading"
            className="mt-2 text-[clamp(1.85rem,3.4vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111827]"
          >
            {heading}
          </h2>
        </div>

        {/* 3-Column Navigation Cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-transparent bg-[#F4F7FB] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white hover:shadow-[0_12px_28px_rgba(16,24,40,0.07)]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#111827] shadow-[0_2px_8px_rgba(16,24,40,0.05)] transition-colors duration-200 group-hover:bg-primary/10 group-hover:text-primary">
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5"
                      strokeWidth={2}
                    />
                  </span>

                  <h3 className="mt-6 text-lg font-bold tracking-[-0.015em] text-[#111827] transition-colors group-hover:text-primary sm:text-[19px]">
                    {item.title}
                  </h3>

                  <p className="card-paragraph mt-2 text-[#475467]">
                    {item.description}
                  </p>
                </div>

                <span className="cta-label mt-6 inline-flex items-center gap-1.5 text-primary transition-colors group-hover:text-primary-hover">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}