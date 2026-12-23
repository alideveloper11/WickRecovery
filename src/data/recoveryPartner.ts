export type PartnerFeatureIconName = "zap" | "shield" | "message";

export interface PartnerFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: PartnerFeatureIconName;
}

export interface PartnerStatItem {
  id: string;
  value: string;
  label: string;
  highlight?: boolean;
}

export interface RecoveryPartnerData {
  eyebrow: string;
  heading: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageTitle: string;
  imageSubtitle: string;
  features: PartnerFeatureItem[];
  stats: PartnerStatItem[];
}

export const recoveryPartnerData: RecoveryPartnerData = {
  eyebrow: "INCIDENT COMMAND & VEHICLE TRANSIT",
  heading: "Your Vehicle Recovery Partner",
  description:
    "Wick Recovery delivers high-precision roadside vehicle extraction and specialized logistics throughout the UK. Engineered around operational discipline and rapid mechanical response, our teams safeguard motorists, commercial operators, and luxury performance vehicle owners in critical roadside scenarios.",
  imageSrc: "/images/about/depot-operations-hub.jpg",
  imageAlt:
    "Wick Recovery depot operations hub with orange flatbed recovery trucks parked in formation",
  imageTitle: "Depot Operations Hub & Rapid Readiness Fleet",
  imageSubtitle: "LIVE READINESS: 18 TRUCKS STATIONED ON STANDBY",
  features: [
    {
      id: "rapid-deployment-network",
      title: "Rapid Deployment Network",
      description:
        "Strategically distributed commercial tilt-and-slide rigs stationed adjacent to arterial motorway interchanges, drastically reducing roadside wait times.",
      icon: "zap",
    },
    {
      id: "zero-damage-handling",
      title: "Zero-Damage Handling",
      description:
        "Equipped with ultra-low approach loading angles, soft non-marring 4-point lasso wheel restraints, and specialized EV neutral lock disengagement protocols.",
      icon: "shield",
    },
    {
      id: "direct-human-communication",
      title: "Direct Human Communication",
      description:
        "Direct connection with trained technical incident controllers who evaluate mechanical specs immediately, avoiding frustrating automated call loops.",
      icon: "message",
    },
  ],
  stats: [
    {
      id: "rapid-dispatch",
      value: "Sub-35m",
      label: "RAPID DISPATCH",
    },
    {
      id: "low-approach-tilt",
      value: "5.2° Min",
      label: "LOW-APPROACH TILT",
    },
    {
      id: "transit-protection",
      value: "100%",
      label: "TRANSIT PROTECTION",
      highlight: true,
    },
  ],
};