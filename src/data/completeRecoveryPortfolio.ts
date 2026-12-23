export type PortfolioIconName =
  | "truck"
  | "shield-alert"
  | "siren"
  | "container"
  | "route"
  | "gauge"
  | "wrench"
  | "warehouse"
  | "life-buoy";

export interface CompleteRecoveryServiceItem {
  slug: string;
  badgeText: string;
  badgeTone?: "dark" | "red";
  title: string;
  description: string;
  ctaLabel: string;
  metaLabel: string;
  imageSrc: string;
  imageAlt: string;
  icon: PortfolioIconName;
}

export const completeRecoveryPortfolioData: CompleteRecoveryServiceItem[] = [
  {
    slug: "breakdown-recovery",
    badgeText: "DISPATCH CODE: BRK-01",
    badgeTone: "dark",
    title: "Breakdown Recovery",
    description:
      "Professional vehicle recovery when your car cannot continue its journey. Immediate dispatch for sudden mechanical faults, overheated engines, clutch failures, and dead battery issues.",
    ctaLabel: "Explore Breakdown Recovery",
    metaLabel: "RESPONSE < 35M",
    imageSrc: "/images/services/breakdown-recovery.jpg",
    imageAlt: "Yellow flatbed truck loading a silver car during rain",
    icon: "truck",
  },
  {
    slug: "accident-recovery",
    badgeText: "DISPATCH CODE: ACC-02",
    badgeTone: "dark",
    title: "Accident Recovery",
    description:
      "Vehicle recovery support following an accident, with careful handling during transport. Experienced operators liaise with local authorities and insurers to safely clear impact scenes.",
    ctaLabel: "Explore Accident Recovery",
    metaLabel: "HAZARD CLEARED",
    imageSrc: "/images/services/accident-recovery.jpg",
    imageAlt: "Operator securing a damaged blue car onto a recovery truck",
    icon: "shield-alert",
  },
  {
    slug: "emergency-recovery",
    badgeText: "PRIORITY CODE: EMG-03",
    badgeTone: "red",
    title: "Emergency Recovery",
    description:
      "Immediate rapid recovery assistance for urgent situations, dangerous road shoulders, active traffic blockages, and midnight breakdowns where driver safety is at risk.",
    ctaLabel: "Explore Emergency Recovery",
    metaLabel: "IMMEDIATE QUEUE",
    imageSrc: "/images/services/emergency-recovery.jpg",
    imageAlt: "Emergency recovery van and flatbed at night traffic scene",
    icon: "siren",
  },
  {
    slug: "tow-truck-service",
    badgeText: "FLEET TYPE: SLIDE-TILT",
    badgeTone: "dark",
    title: "Tow Truck Service",
    description:
      "Vehicle towing and transportation for cars that need to be moved safely. Utilizing hydraulic flatbeds that protect bumpers, steering linkages, and low-clearance chassis.",
    ctaLabel: "Explore Tow Truck Service",
    metaLabel: "SAFE LOW-RAMP",
    imageSrc: "/images/services/tow-truck-service.jpg",
    imageAlt: "Slide-tilt recovery lorry transporting a dark SUV on motorway",
    icon: "container",
  },
  {
    slug: "road-recovery",
    badgeText: "CORRIDOR PATROL",
    badgeTone: "dark",
    title: "Road Recovery",
    description:
      "Road recovery support for vehicles that cannot safely continue their journey. Fast extraction from busy roundabouts, single-lane A-roads, and city centre chokepoints.",
    ctaLabel: "Explore Road Recovery",
    metaLabel: "CITY & URBAN",
    imageSrc: "/images/services/road-recovery.jpg",
    imageAlt: "Technician fastening recovery strap on a vehicle wheel",
    icon: "route",
  },
  {
    slug: "motorway-recovery",
    badgeText: "HIGH-SPEED SPECIALIST",
    badgeTone: "dark",
    title: "Motorway Recovery",
    description:
      "Recovery assistance for vehicle breakdowns and incidents involving motorway journeys. Rigorous high-speed safety protocols protecting occupants on smart motorways and hard shoulders.",
    ctaLabel: "Explore Motorway Recovery",
    metaLabel: "M25 • M1 • M4 • M40",
    imageSrc: "/images/services/motorway-recovery.jpg",
    imageAlt: "Heavy motorway recovery truck loading a dark hatchback",
    icon: "gauge",
  },
  {
    slug: "roadside-assistance",
    badgeText: "ON-SITE FIX READY",
    badgeTone: "dark",
    title: "Roadside Assistance",
    description:
      "Practical roadside support to help assess vehicle problems and determine the appropriate next step. Quick triage for punctures, lockouts, minor electronics, and coolant issues.",
    ctaLabel: "Explore Roadside Assistance",
    metaLabel: "DIAGNOSTICS READY",
    imageSrc: "/images/services/roadside-assistance.jpg",
    imageAlt: "Roadside technician inspecting a silver car wheel",
    icon: "wrench",
  },
  {
    slug: "service-and-repairs",
    badgeText: "WORKSHOP FACILITY",
    badgeTone: "dark",
    title: "Service and Repairs Center",
    description:
      "Vehicle servicing and repair support through the Wick Recovery service and repairs centre. Full garage capabilities: brakes, suspension, MOT prep, and complete engine overhauls.",
    ctaLabel: "Explore Service and Repairs",
    metaLabel: "FULL WORKSHOP",
    imageSrc: "/images/services/service-and-repairs.jpg",
    imageAlt: "Mechanics inspecting a blue vehicle on a workshop ramp",
    icon: "warehouse",
  },
  {
    slug: "rescue-and-recovery",
    badgeText: "ALL-TERRAIN / WINCH",
    badgeTone: "dark",
    title: "Rescue and Recovery",
    description:
      "Heavy vehicle rescue and recovery support for situations where an off-road slide, stuck ditch condition, or awkward underground parking requires specialist winch equipment.",
    ctaLabel: "Explore Rescue and Recovery",
    metaLabel: "HEAVY DUTY WINCH",
    imageSrc: "/images/services/rescue-and-recovery.jpg",
    imageAlt: "Heavy-duty winch recovery truck on wet motorway",
    icon: "life-buoy",
  },
];