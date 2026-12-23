export type CapabilityIconName =
  | "car-battery"
  | "alert-octagon"
  | "asterisk"
  | "truck"
  | "sliders"
  | "gauge"
  | "wrench"
  | "settings"
  | "hard-hat";

export interface FleetCapabilityItem {
  id: string;
  slug: string;
  badge: string;
  title: string;
  description: string;
  icon: CapabilityIconName;
}

export interface FleetCapabilitiesData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  metaLabel: string;
  ctaLabel: string;
  ctaHref: string;
  items: FleetCapabilityItem[];
}

export const fleetCapabilitiesData: FleetCapabilitiesData = {
  eyebrow: "FLEET CAPABILITIES",
  heading: "How We Can Help",
  subtitle:
    "Explore our comprehensive fleet capabilities, specialist roadside extractions, and diagnostic centers.",
  metaLabel: "9 SPECIALIZED DIVISIONS AVAILABLE 24/7",
  ctaLabel: "Explore Our Services",
  ctaHref: "/services",
  items: [
    {
      id: "breakdown-recovery",
      slug: "breakdown-recovery",
      badge: "ROADSIDE STANDARD",
      title: "Breakdown Recovery",
      description:
        "Immediate dispatch for non-starting vehicles, battery drainage, alternator failures, and sudden mechanical breakdowns.",
      icon: "car-battery",
    },
    {
      id: "accident-recovery",
      slug: "accident-recovery",
      badge: "INCIDENT RESPONSE",
      title: "Accident Recovery",
      description:
        "Careful extraction and uprighting of collision-damaged vehicles with full insurance documentation and safe storage transit.",
      icon: "alert-octagon",
    },
    {
      id: "emergency-recovery",
      slug: "emergency-recovery",
      badge: "PRIORITY DISPATCH",
      title: "Emergency Recovery",
      description:
        "High-priority extraction for motorists stranded in hazardous positions, active motorway carriageways, or bad weather.",
      icon: "asterisk",
    },
    {
      id: "tow-truck-service",
      slug: "tow-truck-service",
      badge: "COMMERCIAL TOWING",
      title: "Tow Truck Service",
      description:
        "Under-lift and wheel-lift towing for tight parking structures, restricted multi-storey clearance, and non-freewheeling cars.",
      icon: "truck",
    },
    {
      id: "road-recovery",
      slug: "road-recovery",
      badge: "URBAN & RURAL",
      title: "Road Recovery",
      description:
        "Comprehensive road incident support, off-road recovery, ditch extractions, and soft-ground winching operations.",
      icon: "sliders",
    },
    {
      id: "motorway-recovery",
      slug: "motorway-recovery",
      badge: "SMART MOTORWAYS",
      title: "Motorway Recovery",
      description:
        "PAS 43 compliant safety extractions across high-speed M-roads, managed smart motorways, and all-lane running sections.",
      icon: "gauge",
    },
    {
      id: "roadside-assistance",
      slug: "roadside-assistance",
      badge: "MOBILE MECHANICS",
      title: "Roadside Assistance",
      description:
        "On-scene diagnosis, tire puncture changeovers, jump-starts, fuel drainage, and minor roadside mechanical troubleshooting.",
      icon: "wrench",
    },
    {
      id: "service-and-repairs-center",
      slug: "service-and-repairs-center",
      badge: "WORKSHOP BAYS",
      title: "Service and Repairs Center",
      description:
        "Direct transfer into fully equipped workshop facilities featuring hydraulic vehicle lifts, computer diagnostics, and expert technicians.",
      icon: "settings",
    },
    {
      id: "rescue-and-recovery",
      slug: "rescue-and-recovery",
      badge: "HEAVY LOGISTICS",
      title: "Rescue and Recovery",
      description:
        "Specialized heavy winching, fleet repatriation, complex roll-over recovery, and scheduled long-distance transport.",
      icon: "hard-hat",
    },
  ],
};