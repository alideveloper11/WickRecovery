import type { ServiceOverviewColumnsData } from "@/data/serviceDetailData";

export interface ServiceOverviewColumnsProps {
  data: ServiceOverviewColumnsData;
}

export default function ServiceOverviewColumns({
  data,
}: ServiceOverviewColumnsProps) {
  return (
    <section
      aria-label="Service overview"
      className="relative w-full overflow-hidden bg-[#050507] px-6 py-16 text-white lg:px-10 lg:py-24"
    >
      {/* Layered Contour Wave Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[340px] sm:h-[380px] lg:h-[420px]"
      >
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Back Ridge */}
          <path
            d="M0 0H1440V165C1240 225 1030 110 810 155C590 200 385 275 180 215C90 188 35 168 0 175V0Z"
            fill="#1D1D22"
          />
          {/* Second Contour Band */}
          <path
            d="M0 68C195 28 380 155 595 142C815 128 995 38 1220 82C1315 101 1385 118 1440 112V280C1255 322 1045 208 825 234C605 260 415 348 190 288C105 265 42 242 0 250V68Z"
            fill="#151519"
          />
          {/* Front Soft Ridge */}
          <path
            d="M0 178C215 132 415 242 645 224C875 206 1085 122 1315 166C1365 176 1408 186 1440 192V360C1210 398 985 292 755 314C525 336 315 402 105 344C55 330 22 318 0 322V178Z"
            fill="#0D0D10"
          />
        </svg>

        {/* Smooth Fade Into Solid Black */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#050507]" />
      </div>

      {/* Subtle Ambient Accent Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 z-0 h-64 w-96 rounded-full bg-white/[0.03] blur-3xl"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {data.columns.map((column) => (
            <article key={column.id} className="max-w-[640px]">
              <h2 className="text-[clamp(1.85rem,3.1vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
                {column.headingLine1}
                <br />
                {column.headingLine2Prefix}{" "}
                <span className="text-primary">{column.headingHighlight}</span>
                {column.headingSuffix ?? "."}
              </h2>

              <p className="mt-6 text-sm leading-[1.78] text-white/80 sm:text-[15px] lg:text-[15.5px]">
                {column.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}