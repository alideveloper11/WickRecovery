export interface ReliabilityColumnItem {
  id: string;
  headingStart: string;
  headingHighlight: string;
  headingEnd?: string;
  description: string;
}

export interface EngineeredReliabilityBannerProps {
  badgeText?: string;
  leftStepNumber?: string;
  rightStepNumber?: string;
  columns?: [ReliabilityColumnItem, ReliabilityColumnItem];
}

const DEFAULT_RELIABILITY_DATA: {
  badgeText: string;
  leftStepNumber: string;
  rightStepNumber: string;
  columns: [ReliabilityColumnItem, ReliabilityColumnItem];
} = {
  badgeText: "ENGINEERED RELIABILITY",
  leftStepNumber: "01",
  rightStepNumber: "02",
  columns: [
    {
      id: "professional-car-towing",
      headingStart: "Professional Car Towing & Recovery",
      headingHighlight: "Services",
      headingEnd: ".",
      description:
        "Whether you're dealing with an unexpected breakdown, an accident, or need to transport your vehicle to another location, our professional car towing and recovery services are here to help. We provide reliable, safe, and efficient recovery solutions tailored to your needs, ensuring your vehicle is handled with care from collection to delivery. Our goal is to make every recovery as smooth and stress-free as possible through dependable assistance, professional service, and a commitment to customer satisfaction. From local towing to long-distance vehicle transportation, you can count on us to get your vehicle where it needs to be, safely and securely.",
    },
    {
      id: "reliable-car-recovery",
      headingStart: "Reliable Car Recovery Solutions",
      headingHighlight: "You Can Trust",
      headingEnd: ".",
      description:
        "When your vehicle breaks down or an unexpected situation leaves you stranded, our professional car recovery and towing services are here to help. We provide dependable solutions for roadside breakdowns, accident recovery, and vehicle transportation, ensuring your car is handled with care and professionalism at every step. Whether you need a quick local tow or long-distance vehicle transport, our focus is on delivering a safe, smooth, and hassle-free experience. With a commitment to reliability, customer satisfaction, and quality service, we make getting your vehicle to its destination easier and more convenient.",
    },
  ],
};

export default function EngineeredReliabilityBanner({
  badgeText = DEFAULT_RELIABILITY_DATA.badgeText,
  leftStepNumber = DEFAULT_RELIABILITY_DATA.leftStepNumber,
  rightStepNumber = DEFAULT_RELIABILITY_DATA.rightStepNumber,
  columns = DEFAULT_RELIABILITY_DATA.columns,
}: EngineeredReliabilityBannerProps) {
  return (
    <section
      aria-label="Engineered Reliability Overview"
      className="relative w-full overflow-hidden bg-black text-foreground"
    >
      {/* Pure SVG Red Wave Background — sharp on all screens, no image file needed */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-[120px] w-full sm:h-[155px] lg:h-[195px]"
      >
        <path
          d="M0,45 C220,145 480,25 760,65 C1040,105 1230,175 1440,165 L1440,220 L0,220 Z"
          className="fill-primary"
        />
      </svg>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-12 pb-20 sm:pt-14 sm:pb-24 lg:px-10 lg:pt-16 lg:pb-28">
        {/* Top Centered Stepper Pill: (01) [ENGINEERED RELIABILITY] (02) */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-primary shadow-sm sm:h-11 sm:w-11 sm:text-[15px]">
            {leftStepNumber}
          </span>

          <span className="rounded-md bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-primary shadow-sm sm:px-5 sm:text-[11px]">
            {badgeText}
          </span>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-primary shadow-sm sm:h-11 sm:w-11 sm:text-[15px]">
            {rightStepNumber}
          </span>
        </div>

        {/* 2-Column Content Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 lg:mt-12 lg:gap-20">
          {columns.map((col) => (
            <article key={col.id} className="max-w-[560px]">
              <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
                {col.headingStart}{" "}
                <span className="text-primary">{col.headingHighlight}</span>
                {col.headingEnd}
              </h2>

              <p className="mt-5 text-sm leading-[1.75] text-white/90 sm:text-[15px]">
                {col.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}