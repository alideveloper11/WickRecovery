export type RecoveryIconName = "car" | "truck" | "shield" | "route";

export interface RecoveryServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  icon: RecoveryIconName;
}

export const recoveryServicesData: RecoveryServiceItem[] = [
  {
    id: "breakdown-recovery-1",
    title: "Breakdown Recovery",
    description:
      "Immediate roadside response for unexpected mechanical breakdowns, engine overheating, electronic immobilizations, and transmission lockups.",
    image: "/images/services/breakdown-recovery.jpg",
    imageAlt: "Operator securing a silver hatchback onto a flatbed recovery truck",
    href: "/services/breakdown-recovery",
    icon: "car",
  },
  {
    id: "accident-recovery",
    title: "Accident Recover",
    description:
      "Vehicle recovery support following an accident, with careful handling during transport. Experienced operators liaise with local authorities and insurers to safely clear impact scenes.",
    image: "/images/services/accident-recovery.jpg",
    imageAlt: "Operator securing a damaged blue car onto a recovery truck",
    href: "/services/accident-recovery",
    icon: "car",
  },
  {
    id: "emergency-recovery",
    title: "Emergency Recovery",
    description:
      "Immediate rapid recovery assistance for urgent situations, dangerous road shoulders, active traffic blockages, and midnight breakdowns where driver safety is at risk.",
    image: "/images/services/emergency-recovery.jpg",
    imageAlt: "Emergency recovery van and flatbed at night traffic scene",

    href: "/services/emergency-recovery",
    icon: "car",
  },
  {
    id: "tow-truck-service",
    title: "Tow Truck Service",
    description:
      "Vehicle towing and transportation for cars that need to be moved safely. Utilizing hydraulic flatbeds that protect bumpers, steering linkages, and low-clearance chassis.",
    image: "/images/services/tow-truck-service.jpg",
    imageAlt: "Slide-tilt recovery lorry transporting a dark SUV on motorway",
    href: "/services/tow-truck-service",

    icon: "car",
  },
  {
    id: "road-recovery",
    title: "Road Recovery",
    description:
      "Road recovery support for vehicles that cannot safely continue their journey. Fast extraction from busy roundabouts, single-lane A-roads, and city centre chokepoints.",
    image: "/images/services/road-recovery.jpg",
    imageAlt: "Technician fastening recovery strap on a vehicle wheel",
    href: "/services/road-recovery",
    icon: "car",
  },
  {
    id: "motorway-recovery",
    title: "Motorway Recovery",
    description:
      "Recovery assistance for vehicle breakdowns and incidents involving motorway journeys. Rigorous high-speed safety protocols protecting occupants on smart motorways and hard shoulders.",
    image: "/images/services/motorway-recovery.jpg",
    imageAlt: "Heavy motorway recovery truck loading a dark hatchback",
    href: "/services/motorway-recovery",
    icon: "car",
  },
];