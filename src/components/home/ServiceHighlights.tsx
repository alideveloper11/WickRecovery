"use client";


type HighlightIconName =
  | "truck"
  | "shield-check"
  | "wrench"
  | "headset";

interface ServiceHighlightItem {
  id: string;
  icon: HighlightIconName;
  title: string;
  description: string;
}

const serviceHighlightsData: ServiceHighlightItem[] = [
  {
    id: "professional-recovery",
    icon: "truck",
    title: "Professional Recovery",
    description: "Heavy-duty flatbeds & trained operators.",
  },
  {
    id: "careful-handling",
    icon: "shield-check",
    title: "Careful Handling",
    description: "Specialist soft straps & low-angle loading.",
  },
  {
    id: "roadside-assistance",
    icon: "wrench",
    title: "Roadside Assistance",
    description: "On-scene diagnostics, wheel change & recovery.",
  },
  {
    id: "convenient-contact",
    icon: "headset",
    title: "Convenient Contact",
    description: "Direct hotline & rapid dispatch routing.",
  },
];

import {
  Headset,
  ShieldCheck,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";


const iconMap: Record<HighlightIconName, LucideIcon> = {
  truck: Truck,
  "shield-check": ShieldCheck,
  wrench: Wrench,
  headset: Headset,
};

interface ServiceHighlightsProps {
  items?: ServiceHighlightItem[];
}

function HighlightCard({ item }: { item: ServiceHighlightItem }) {
  const Icon = iconMap[item.icon];

  return (
    <article className="flex w-[290px] shrink-0 items-start gap-4 rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] ring-1 ring-slate-100 transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.1)] sm:w-[320px] lg:w-[336px]">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E9EDF5] text-primary">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
      </div>

      <div className="min-w-0">
        <h3 className="text-[17px] font-bold leading-[1.3] text-[#101828]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm leading-[1.55] text-[#667085]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function ServiceHighlights({
  items = serviceHighlightsData,
}: ServiceHighlightsProps) {
  return (
    <section
      aria-label="Service highlights"
      className="mx-auto w-full overflow-hidden bg-[#F8F9FB] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className=" relative overflow-hidden">
          {/* Seamless infinite scrolling track — pauses on hover */}
          <div className="highlights-marquee flex w-max gap-5">
            {items.map((item) => (
              <HighlightCard key={`first-${item.id}`} item={item} />
            ))}
            {items.map((item) => (
              <div key={`second-${item.id}`} aria-hidden="true">
                <HighlightCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}