import Image from "next/image";

export interface TowingBannerColumn {
  id: string;
  headingStart: string;
  headingHighlight: string;
  headingEnd?: string;
  description: string;
}

export interface TowingRecoveryBannerProps {
  imageSrc?: string;
  imageAlt?: string;
  columns?: [TowingBannerColumn, TowingBannerColumn];
}

const DEFAULT_TOWING_BANNER_DATA: {
  imageSrc: string;
  imageAlt: string;
  columns: [TowingBannerColumn, TowingBannerColumn];
} = {
  imageSrc: "/images/services/towing-recovery-bg.jpg",
  imageAlt:
    "Heavy-duty flatbed tow truck transporting an SUV and towing a white sedan",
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

export default function TowingRecoveryBanner({
  imageSrc = DEFAULT_TOWING_BANNER_DATA.imageSrc,
  imageAlt = DEFAULT_TOWING_BANNER_DATA.imageAlt,
  columns = DEFAULT_TOWING_BANNER_DATA.columns,
}: TowingRecoveryBannerProps) {
  return (
    <section
      aria-label="Towing and Recovery Overview"
      className="relative w-full overflow-hidden bg-black text-foreground"
    >
      {/* Background Image + Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/85"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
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