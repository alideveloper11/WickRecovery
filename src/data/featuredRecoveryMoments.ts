export interface FeaturedRecoveryMomentSlide {
  id: string;
  caseLabel: string;
  locationMeta: string;
  title: string;
  description: string;
  highlightNote: string;
  destinationNote: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FeaturedRecoveryMomentsData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  autoSlideIntervalMs: number;
  slides: FeaturedRecoveryMomentSlide[];
}

export const featuredRecoveryMomentsData: FeaturedRecoveryMomentsData = {
  eyebrow: "SPOTLIGHT ARCHIVES",
  heading: "Featured Recovery Moments",
  subtitle:
    "Critical extractions, non-standard transport cases, and difficult recoveries successfully executed without incident.",
  autoSlideIntervalMs: 5500,
  slides: [
    {
      id: "case-01",
      caseLabel: "FEATURED CASE 01",
      locationMeta: "M1 CORRIDOR • 02:15 HRS",
      title: "All-Weather Low-Approach Supercar Load",
      description:
        "Handling a lowered track-spec GT car stranded with transmission failure. Using our custom 4-degree ultra-shallow hydraulic ramp angle, front splitter clearance was maintained at 35mm with absolute zero ground impact.",
      highlightNote: "0mm Scrape Guarantee",
      destinationNote: "Transport to Official Dealer Workshop",
      imageSrc: "/images/gallery/intercity-transport.jpg",
      imageAlt:
        "Technician securing a vehicle onto a flatbed recovery truck on a rainy UK motorway",
    },
    {
      id: "case-02",
      caseLabel: "FEATURED CASE 02",
      locationMeta: "M25 JUNCTION 16 • 01:42 HRS",
      title: "Night-Time Hard Shoulder Extraction",
      description:
        "Rapid lane isolation and 4-point wheel lasso winching under low-visibility traffic conditions, clearing the carriageway ahead of peak morning flow.",
      highlightNote: "Sub-12 Min Isolation",
      destinationNote: "Safe Custody & Diagnostic Transfer",
      imageSrc: "/images/gallery/m25-clearance.jpg",
      imageAlt:
        "Recovery truck with amber beacons positioned behind a stranded vehicle at night",
    },
    {
      id: "case-03",
      caseLabel: "FEATURED CASE 03",
      locationMeta: "CENTRAL LONDON • 04:10 HRS",
      title: "Subterranean EV Neutral-Lock Transfer",
      description:
        "Precision skate extraction from a restricted multi-storey car park using battery-safe wheel dollies and climate-controlled cab repatriation.",
      highlightNote: "EV High-Voltage Certified",
      destinationNote: "Direct Home & Specialist Bay Drop-Off",
      imageSrc: "/images/gallery/chassis-diagnostics.jpg",
      imageAlt:
        "Low-profile recovery chassis transporting an electric SUV through an urban corridor",
    },
  ],
};