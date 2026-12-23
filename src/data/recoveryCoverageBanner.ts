export interface RecoveryCoverageBlock {
  id: string;
  heading: string;
  description: string;
}

export interface RecoveryCoverageBannerData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  blocks: RecoveryCoverageBlock[];
}

export const recoveryCoverageBannerData: RecoveryCoverageBannerData = {
  eyebrow: "24/7 VEHICLE RECOVERY",
  heading: "Professional Recovery for Every Situation",
  subtitle: "Whatever the Breakdown, We've Got You Covered",
  ctaLabel: "Request a Quote",
  ctaHref: "/contact",
  blocks: [
    {
      id: "overview",
      heading: "Reliable Car Recovery and Towing Services",
      description:
        "From unexpected roadside breakdowns to long-distance vehicle transportation, our car recovery service is designed to make every journey easier. We focus on reliable assistance, careful vehicle handling, and a smooth recovery experience from start to finish. Whether your car has suddenly stopped working, you've been involved in an accident, or you need to transport your vehicle to another location, our team is ready to provide the support you need. We understand how stressful vehicle troubles can be, which is why we aim to make the entire process as simple, safe, and hassle-free as possible.",
    },
    {
      id: "local-coverage",
      heading: "Coverage Across Your Area",
      description:
        "Looking for dependable car recovery near you? We provide professional towing and vehicle recovery services across London, the M25 corridor, and surrounding areas. Whether you need emergency breakdown assistance, accident recovery, or vehicle transportation, our team is ready to help you find the right recovery solution.",
    },
  ],
};