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
    id: "breakdown-recovery-2",
    title: "Breakdown Recovery",
    description:
      "Immediate roadside response for unexpected mechanical breakdowns, engine overheating, electronic immobilizations, and transmission lockups.",
    image: "/images/services/breakdown-recovery-alt.jpg",
    imageAlt: "Roadside technician preparing a vehicle for flatbed loading",
    href: "/services/breakdown-recovery",
    icon: "car",
  },
  {
    id: "vehicle-transportation",
    title: "Vehicle Transportation",
    description:
      "Professional single-vehicle transport for private car sales, auction collections (BCA, Copart), and bespoke dealer inter-branch delivery nationwide.",
    image: "/images/services/vehicle-transportation.jpg",
    imageAlt: "Flatbed recovery lorry transporting a dark SUV on the motorway",
    href: "/services/vehicle-transportation",
    icon: "car",
  },
  {
    id: "accidental-recovery",
    title: "Accidental Recovery",
    description:
      "Immediate roadside response for unexpected mechanical breakdowns, engine overheating, electronic immobilizations, and transmission lockups.",
    image: "/images/services/accidental-recovery.jpg",
    imageAlt: "Recovery crew attaching wheel straps after a roadside incident",
    href: "/services/accidental-recovery",
    icon: "car",
  },
  {
    id: "breakdown-recovery-3",
    title: "Breakdown Recovery",
    description:
      "Immediate roadside response for unexpected mechanical breakdowns, engine overheating, electronic immobilizations, and transmission lockups.",
    image: "/images/services/breakdown-recovery-3.jpg",
    imageAlt: "Flatbed recovery truck loading a vehicle in live traffic",
    href: "/services/breakdown-recovery",
    icon: "car",
  },
  {
    id: "long-distance-recovery",
    title: "Long-Distance Recovery",
    description:
      "Extended cross-county and intercity transport. Dedicated secure conveyance for electric vehicles (EVs), luxury vehicles, lowered chassis, and prestige marques.",
    image: "/images/services/long-distance-recovery.jpg",
    imageAlt: "Yellow Wick Recovery flatbed truck loading a car at dusk",
    href: "/services/long-distance-recovery",
    icon: "car",
  },
];