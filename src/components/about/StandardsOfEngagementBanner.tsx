import {
  standardsOfEngagementData,
  type StandardsOfEngagementData,
} from "@/data/standardsOfEngagement";

export interface StandardsOfEngagementBannerProps {
  data?: StandardsOfEngagementData;
}

export default function StandardsOfEngagementBanner({
  data = standardsOfEngagementData,
}: StandardsOfEngagementBannerProps) {
  return (
    <section
      aria-labelledby="standards-of-engagement-heading"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {/* Layered SVG Red/Black Waves (Top-Left & Bottom-Right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        {/* Top-left dark-to-bright crimson waves */}
        <path
          d="M0,0 L615,0 C590,75 510,125 415,155 C305,190 220,245 0,275 Z"
          fill="#590306"
        />
        <path
          d="M0,0 L485,0 C455,60 390,105 310,130 C215,160 130,205 0,225 Z"
          fill="#8A070C"
        />
        <path
          d="M0,0 L355,0 C330,52 275,90 205,112 C130,136 65,165 0,180 Z"
          fill="#BF0D14"
        />
        <path
          d="M0,0 L215,0 C195,42 150,70 95,88 C55,102 25,112 0,122 Z"
          fill="#E61A24"
        />

        {/* Bottom-right dark-to-bright crimson waves */}
        <path
          d="M1440,145 C1270,155 1170,210 1055,255 C945,298 875,355 855,420 L1440,420 Z"
          fill="#590306"
        />
        <path
          d="M1440,195 C1305,215 1215,260 1120,305 C1030,348 970,382 955,420 L1440,420 Z"
          fill="#8A070C"
        />
        <path
          d="M1440,255 C1335,275 1255,310 1185,355 C1130,390 1095,406 1075,420 L1440,420 Z"
          fill="#BF0D14"
        />
        <path
          d="M1440,315 C1365,332 1305,360 1255,392 C1225,408 1205,414 1190,420 L1440,420 Z"
          fill="#E61A24"
        />
      </svg>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-14 sm:py-16 lg:px-10 lg:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/95 sm:text-xs">
          {data.eyebrow}
        </p>

        <h2
          id="standards-of-engagement-heading"
          className="mt-4 max-w-[980px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white"
        >
          {data.heading}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 lg:mt-8 lg:gap-16">
          {data.paragraphs.map((text, index) => (
            <p
              key={index}
              className="max-w-[600px] text-sm leading-[1.75] text-white/90 sm:text-[15px]"
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}