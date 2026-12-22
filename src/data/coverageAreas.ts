export type CoverageIconType = "pin" | "corridor";

export interface CoverageAreaItem {
  id: string;
  region: string;
  icon: CoverageIconType;
  description: string;
  eta: string;
  href: string;
  keywords: string[];
}

export const coverageAreasData: CoverageAreaItem[] = [
  {
    id: "greater-london-ring",
    region: "Greater London",
    icon: "pin",
    description:
      "Inner & Outer Ring, North/South Circular, Congestion & ULEZ compliant transport.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/greater-london",
    keywords: ["london", "ulez", "north circular", "south circular", "e1", "sw1", "w1"],
  },
  {
    id: "m25-dartford-thurrock",
    region: "Greater London",
    icon: "corridor",
    description:
      "Complete motorway junction coverage from J1 Dartford to J31 Thurrock circular.",
    eta: "ETA: ~20–30 MINS",
    href: "/areas/m25-corridor",
    keywords: ["m25", "dartford", "thurrock", "junction", "motorway", "essex"],
  },
  {
    id: "surrey-m3-a3",
    region: "Greater London",
    icon: "pin",
    description:
      "Guildford, Woking, Epsom, Reigate, M3 corridor, and A3 southbound interchanges.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/surrey-corridor",
    keywords: ["surrey", "guildford", "woking", "epsom", "reigate", "m3", "a3"],
  },
  {
    id: "kent-m20-m2",
    region: "Greater London",
    icon: "pin",
    description:
      "Inner & Outer Ring, North/South Circular, Congestion & ULEZ compliant transport.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/kent-corridor",
    keywords: ["kent", "m20", "m2", "medway", "maidstone"],
  },
  {
    id: "m1-m4-gateway",
    region: "Greater London",
    icon: "corridor",
    description:
      "Complete motorway junction coverage from J1 Dartford to J31 Thurrock circular.",
    eta: "ETA: ~20–30 MINS",
    href: "/areas/m1-m4-gateway",
    keywords: ["m1", "m4", "watford", "heathrow", "slough"],
  },
  {
    id: "south-east-hubs",
    region: "Greater London",
    icon: "pin",
    description:
      "Guildford, Woking, Epsom, Reigate, M3 corridor, and A3 southbound interchanges.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/south-east-hubs",
    keywords: ["brighton", "m23", "gatwick", "crawley", "a23"],
  },
];