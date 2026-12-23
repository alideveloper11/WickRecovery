export type RegionalCapabilityIconName =
  | "car-alert"
  | "siren"
  | "activity"
  | "truck"
  | "wrench"
  | "traffic-cone";

export interface RegionalCapabilityItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  metaLabel: string;
  icon: RegionalCapabilityIconName;
}

export const regionalServicesCapabilityData: RegionalCapabilityItem[] = [
  {
    id: "breakdown-recovery",
    slug: "breakdown-recovery",
    title: "Breakdown Recovery",
    description:
      "Mechanical failure, electrical faults, and roadside winching.",
    metaLabel: "24/7 AVAILABLE",
    icon: "car-alert",
  },
  {
    id: "accident-recovery",
    slug: "accident-recovery",
    title: "Accident Recovery",
    description:
      "Post-collision extraction and secure safe storage transfer.",
    metaLabel: "PRIORITY INCIDENT",
    icon: "siren",
  },
  {
    id: "emergency-recovery",
    slug: "emergency-recovery",
    title: "Emergency Recovery",
    description:
      "Rapid intervention on smart motorways and hard shoulders.",
    metaLabel: "UNDER 40 MINS",
    icon: "activity",
  },
  {
    id: "tow-truck-service",
    slug: "tow-truck-service",
    title: "Tow Truck Service",
    description:
      "Wheel-lift and spec-lift trucks for tight urban settings.",
    metaLabel: "URBAN & MULTI-STOREY",
    icon: "truck",
  },
  {
    id: "roadside-assistance",
    slug: "roadside-assistance",
    title: "Roadside Assistance",
    description:
      "Jump starts, flat tyre changes, and lockout rescue on site.",
    metaLabel: "FIRST-FIX TARGET",
    icon: "wrench",
  },
  {
    id: "motorway-recovery",
    slug: "motorway-recovery",
    title: "Motorway Recovery",
    description:
      "Specialist compliance with National Highways standards.",
    metaLabel: "CORRIDOR STANDBY",
    icon: "traffic-cone",
  },
];