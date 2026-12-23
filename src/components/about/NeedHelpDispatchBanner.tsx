"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  needHelpDispatchData,
  type NeedHelpDispatchData,
} from "@/data/needHelpDispatchBanner";

export interface NeedHelpDispatchBannerProps {
  data?: NeedHelpDispatchData;
}

export default function NeedHelpDispatchBanner({
  data = needHelpDispatchData,
}: NeedHelpDispatchBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  // Position state (percentages or px) for the floating orb
  const [orbPos, setOrbPos] = useState({ x: 12, y: 38 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Ball physics variables
    let posX = 15; // initial percentage
    let posY = 40; // initial percentage
    let velX = 0.08 + Math.random() * 0.05; // speed per frame in % units
    let velY = 0.06 + Math.random() * 0.05;
    const orbSizePct = 12; // approximate relative width on container

    let animationId: number;

    const updatePhysics = () => {
      posX += velX;
      posY += velY;

      // Bounce limits
      if (posX <= 2) {
        posX = 2;
        velX = -velX * (0.95 + Math.random() * 0.1);
      } else if (posX >= 98 - orbSizePct) {
        posX = 98 - orbSizePct;
        velX = -velX * (0.95 + Math.random() * 0.1);
      }

      if (posY <= 4) {
        posY = 4;
        velY = -velY * (0.95 + Math.random() * 0.1);
      } else if (posY >= 96 - orbSizePct) {
        posY = 96 - orbSizePct;
        velY = -velY * (0.95 + Math.random() * 0.1);
      }

      setOrbPos({ x: posX, y: posY });
      animationId = requestAnimationFrame(updatePhysics);
    };

    animationId = requestAnimationFrame(updatePhysics);

    // Mouse interactive gently pushing orb away if too close
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mousePctX = ((e.clientX - rect.left) / rect.width) * 100;
      const mousePctY = ((e.clientY - rect.top) / rect.height) * 100;

      const dx = posX + orbSizePct / 2 - mousePctX;
      const dy = posY + orbSizePct / 2 - mousePctY;
      const dist = Math.hypot(dx, dy);

      if (dist < 18) {
        const force = (18 - dist) * 0.006;
        velX += (dx / (dist || 1)) * force;
        velY += (dy / (dist || 1)) * force;

        // Clamp extreme speeds
        const maxSpeed = 0.45;
        velX = Math.max(-maxSpeed, Math.min(maxSpeed, velX));
        velY = Math.max(-maxSpeed, Math.min(maxSpeed, velY));
      }
    };

    container.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-labelledby="need-help-dispatch-heading"
      className="relative w-full overflow-hidden bg-[#0A0B0E] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-radial-[circle_at_50%_50%] from-red-950/15 via-[#0A0B0E] to-[#0A0B0E]"
      />

      {/* Free-Floating Black Circle Orb with Red Aura/Shadow */}
      <div
        ref={orbRef}
        aria-hidden="true"
        style={{
          left: `${orbPos.x}%`,
          top: `${orbPos.y}%`,
          willChange: "left, top",
        }}
        className="pointer-events-none absolute z-10 h-24 w-24 rounded-full bg-[#121418] shadow-[0_0_55px_22px_rgba(230,26,36,0.22),_inset_0_0_20px_rgba(230,26,36,0.15)] transition-shadow duration-300 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36"
      >
        {/* Pulsating red inner ring */}
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/10 opacity-60" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 text-center lg:px-10">
        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary sm:text-[11px]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span>{data.badgeText}</span>
        </div>

        {/* Heading */}
        <h2
          id="need-help-dispatch-heading"
          className="mt-6 text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
        >
          {data.headingStart}{" "}
          <span className="text-primary">{data.headingHighlight}</span>
          {data.headingEnd && ` ${data.headingEnd}`}
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-4.5 max-w-[650px] text-sm leading-[1.7] text-white/80 sm:text-base lg:text-[17px]">
          {data.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href={data.primaryHref}
            className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border-2 border-transparent bg-primary px-6 text-white shadow-[0_8px_22px_rgba(230,26,36,0.35)] transition-colors duration-200 hover:border-white hover:bg-primary-hover"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span>{data.primaryLabel}</span>
          </Link>

          <Link
            href={data.secondaryHref}
            className="cta-label inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-white/20 bg-[#12141A]/95 px-6 text-white transition-colors duration-200 hover:border-primary hover:bg-[#12141A]"
          >
            <span>{data.secondaryLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}