"use client";

import { useState } from "react";
import Image from "next/image";
import type {
  AreaArterialNetworkData,
  AreaNetworkLegendTone,
  AreaNetworkNode,
} from "@/data/areaDetailData";

const legendSwatchClasses: Record<AreaNetworkLegendTone, string> = {
  red: "h-[3px] w-4 rounded-full bg-primary",
  slate: "h-[3px] w-4 rounded-full bg-slate-400",
  "dot-red": "h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(230,26,36,0.9)]",
};

export interface AreaArterialNetworkProps {
  data: AreaArterialNetworkData;
}

export default function AreaArterialNetwork({ data }: AreaArterialNetworkProps) {
  const [selectedNode, setSelectedNode] = useState<AreaNetworkNode | null>(
    data.nodes?.[0] ?? null
  );

  return (
    <section
      aria-labelledby="area-arterial-network-heading"
      className="w-full bg-[#070709] text-white"
    >
      {/* Top Telemetry Header & Legend */}
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-end lg:px-10 lg:py-14">
        <div className="max-w-[740px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
            {data.eyebrow}
          </p>

          <h2
            id="area-arterial-network-heading"
            className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
          >
            {data.title}
          </h2>

          <p className="mt-2.5 text-sm leading-[1.65] text-white/70 sm:text-base">
            {data.subtitle}
          </p>
        </div>

        {/* Legend Strip */}
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white/80 sm:text-[11px]">
          {data.legend.map((item) => (
            <li key={item.id} className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={legendSwatchClasses[item.tone]}
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Full-Bleed Responsive Map Canvas */}
      <div className="relative h-[340px] w-full overflow-hidden border-t border-white/10 bg-[#12151C] sm:h-[440px] lg:h-[540px]">
        <Image
          src={data.image.src}
          alt={data.image.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle Top/Bottom Vignette for Telemetry Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709]/35 via-transparent to-[#070709]/55"
        />

        {/* Interactive Strategic Hub Nodes */}
        {data.nodes?.map((node) => {
          const isSelected = selectedNode?.id === node.id;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNode(node)}
              aria-label={`${node.label} — ${node.eta}`}
              style={{
                left: `${node.xPercent}%`,
                top: `${node.yPercent}%`,
              }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-primary shadow-[0_0_14px_rgba(230,26,36,0.95)] transition-transform duration-200 ${
                  isSelected ? "scale-125" : "group-hover:scale-115"
                }`}
              />
              <span className="mt-1.5 hidden whitespace-nowrap rounded bg-[#070709]/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur-xs sm:inline-block">
                {node.label}
              </span>
            </button>
          );
        })}

        {/* Active Node Telemetry Readout */}
        {selectedNode && (
          <div className="absolute right-4 bottom-4 left-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#070709]/90 px-4 py-3 text-xs backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-auto sm:min-w-[280px] sm:text-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                ACTIVE DISPATCH NODE
              </p>
              <p className="mt-0.5 font-extrabold text-white">
                {selectedNode.label}
              </p>
            </div>
            <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold text-white/90">
              {selectedNode.eta}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}