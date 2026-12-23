export type AdvantageIconName =
  | "car"
  | "wrench"
  | "truck"
  | "headset"
  | "phone-call";

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: AdvantageIconName;
}

export interface WhyChooseWickRecoveryData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
  items: AdvantageItem[];
}

export const whyChooseWickRecoveryData: WhyChooseWickRecoveryData = {
  eyebrow: "DECISIVE ADVANTAGES",
  heading: "Why Choose Wick Recovery?",
  subtitle:
    "When stranded on a hazardous shoulder or immobilized in an underground carpark, choosing the right recovery provider determines whether your vehicle suffers costly handling damage.",
  ctaLabel: "Contact Us",
  ctaHref: "/contact",
  imageSrc: "/images/about/metropolitan-coverage.jpg",
  imageAlt:
    "Yellow Wick Recovery flatbed truck transporting a dark saloon past Big Ben in London",
  badgeTitle: "Metropolitan & Motorway Coverage",
  badgeSubtitle: "FULL UK NETWORK FLEET CLEARANCE",
  items: [
    {
      id: "comprehensive-recovery-range",
      title: "A Comprehensive Recovery Range",
      description:
        "Capable of retrieving everything from standard family hatchbacks and performance sports cars to modern heavy electric vehicles and long-wheelbase commercial vans.",
      icon: "car",
    },
    {
      id: "varied-roadside-scenarios",
      title: "Support for Varied Roadside Scenarios",
      description:
        "From live smart motorway breakdowns and hard-shoulder recovery to tight subterranean basement parking extractions and post-collision clearance.",
      icon: "wrench",
    },
    {
      id: "vehicle-transportation-assistance",
      title: "Vehicle Transportation Assistance",
      description:
        "Dedicated intercity transport for non-running restoration projects, dealership vehicle swaps, private collector deliveries, and online auction pickups.",
      icon: "truck",
    },
    {
      id: "clear-communication",
      title: "Clear Communication on Recovery Needs",
      description:
        "We ensure proper pre-dispatch diagnostic assessment to guarantee that the correct rig, ramp angle, and winch power are deployed on the very first dispatch.",
      icon: "headset",
    },
    {
      id: "convenient-contact-channels",
      title: "Convenient 24/7 Contact Channels",
      description:
        "Direct toll-free phone coordination and real-time digital intake with zero wait times during inclement weather or emergency night incidents.",
      icon: "phone-call",
    },
  ],
};