export type GalleryOperationCategory =
  | "All Images"
  | "Breakdown Recovery"
  | "Vehicle Transportation"
  | "Tow Truck Service"
  | "Recovery Fleet";

export type GalleryOperationVariant = "featured" | "tall" | "standard" | "banner";

export interface GalleryOperationItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryOperationCategory, "All Images">;
  variant: GalleryOperationVariant;
  imageSrc: string;
  imageAlt: string;
  badges: string[];
  metadata?: string[];
  footerNote?: string;
  pills?: string[];
}

export interface GalleryOperationsData {
  totalCountLabel: string;
  hintText: string;
  categories: GalleryOperationCategory[];
  items: GalleryOperationItem[];
}

export const galleryOperationsData: GalleryOperationsData = {
  totalCountLabel: "All Images (18)",
  hintText: "Click any photograph for technical metadata and fullscreen view",
  categories: [
    "All Images",
    "Breakdown Recovery",
    "Vehicle Transportation",
    "Tow Truck Service",
    "Recovery Fleet",
  ],
  items: [
    {
      id: "m25-junction-16",
      title: "Rapid Lane Clearance • M25 Junction 16",
      subtitle:
        "Precision winching under hazardous low-light motorway conditions. Vehicle safely loaded and isolated in under 12 minutes.",
      category: "Breakdown Recovery",
      variant: "featured",
      imageSrc: "/images/gallery/m25-clearance.jpg",
      imageAlt:
        "Technician securing a blue hatchback onto a flatbed recovery truck on the M25 motorway",
      badges: ["M25 MOTORWAY", "LIVE INCIDENT"],
      metadata: [
        "01:42 GMT",
        "Zero-Contact Winch",
        "High-Vis Beacon Array",
      ],
    },
    {
      id: "lasso-anchoring",
      title: "4-Point Wheel Lasso Anchoring",
      subtitle:
        "Zero chassis contact and no mechanical tension placed on delicate active dampers or alloy rims.",
      category: "Tow Truck Service",
      variant: "tall",
      imageSrc: "/images/gallery/lasso-anchoring.jpg",
      imageAlt:
        "Close-up of soft-tie wheel lasso straps securing a vehicle during motorway recovery",
      badges: ["ROADSIDE ASSISTANCE"],
      footerNote: "SAFETY AUDIT PASSED",
    },
    {
      id: "intercity-transport",
      title: "Intercity Vehicle Transport",
      subtitle:
        "Range Rover Velar safely secured for long-haul national transport.",
      category: "Vehicle Transportation",
      variant: "standard",
      imageSrc: "/images/gallery/intercity-transport.jpg",
      imageAlt:
        "Yellow recovery truck transporting an SUV past Big Ben in London",
      badges: ["TRANSPORTATION"],
    },
    {
      id: "metropolitan-recovery",
      title: "Metropolitan Rapid Recovery",
      subtitle:
        "Congestion zone navigation with specialized low-profile recovery chassis.",
      category: "Recovery Fleet",
      variant: "standard",
      imageSrc: "/images/gallery/wheel-securing-procedure.jpg",
      imageAlt:
        "Wick Recovery flatbed unit staged along Greater London corridor",
      badges: ["GREATER LONDON"],
    },
    {
      id: "chassis-diagnostics",
      title: "Chassis & Drivetrain Analysis",
      subtitle:
        "Full post-recovery diagnostic sweep in our climate-controlled workshop.",
      category: "Breakdown Recovery",
      variant: "standard",
      imageSrc: "/images/gallery/chassis-diagnostics.jpg",
      imageAlt:
        "Technicians inspecting a blue hatchback raised on a hydraulic lift in the workshop",
      badges: ["DIAGNOSTIC HUB"],
    },
    {
      id: "heavy-dispatch-centre",
      title: "Multi-Vehicle Heavy Dispatch Centre",
      subtitle:
        "Our modern depot ensures zero equipment downtime with computerized telemetry tracking, automated driver allocation, and 24/7 maintenance rotation.",
      category: "Recovery Fleet",
      variant: "banner",
      imageSrc: "/images/gallery/m25-clearance.jpg",
      imageAlt:
        "Recovery crew staging multi-vehicle extraction equipment on a slide-bed platform",
      badges: ["HQ FLEET STAGING"],
      pills: ["28 Active Platforms", "EV Certified Fleet"],
    },
  ],
};