import type { ServiceDetailRecord } from "@/data/serviceDetailData";

export const breakdownRecoveryService: ServiceDetailRecord = {
  slug: "breakdown-recovery",
  name: "Breakdown Recovery",
  metaTitle: "Breakdown Recovery | Wick Recovery",
  metaDescription:
    "24/7 hydraulic tilt-and-slide breakdown recovery across UK motorways, hard shoulders, and residential driveways.",
  hero: {
    eyebrow: "EMERGENCY RAPID RESPONSE SERVICE",
    titlePrefix: "Professional",
    titleHighlight: "Breakdown Recovery",
    titleSuffix: "When You Need It Most",
    description:
      "Stranded on the hard shoulder, motorway, or home driveway? Wick Recovery provides safe, prompt vehicle transport and breakdown assistance with specialized hydraulic tilt-and-slide recovery trucks.",
    primaryButton: {
      text: "Call for Recovery",
      href: "tel:01375 531355",
    },
    showcaseImage: {
      src: "/images/service-detail/breakdown-recovery-spec.jpg",
      alt: "Range Rover Velar safely loaded onto a Wick Recovery ultra-low approach flatbed truck",
    },
    showcaseTitle: "Hydraulic Tilt-and-Slide Recovery",
    showcaseSubtitle:"Ultra-shallow loading angles and soft wheel straps for damage-free transit.",
    secondaryButton: {
      text: "Explore Our Services",
      href: "/#services",
    },
    image: {
      src: "/images/service-detail/breakdown-recovery-hero.jpg",
      alt: "Wick Recovery operator loading a silver hatchback onto a hydraulic tilt-and-slide truck on the M6 motorway",
    },
    highlights: [
      "Tilt-Tray Flatbeds",
      "Fully Insured Transport",
      "All Passenger Vehicles & 4x4s",
    ],
    
  },
  specification: {
    eyebrow: "SERVICE SPECIFICATION",
    title: "Comprehensive Breakdown Recovery & Safe Transport Solutions",
    description:
      "When mechanical breakdown, electrical failure, transmission fault, or sudden flat tyre leaves your vehicle inoperable, Wick Recovery is equipped to safely recover and transport your vehicle to any designated garage, workshop, or home address.",
    features: [
      {
        id: "when-you-need",
        title: "When You Need Breakdown Recovery",
        description:
          "Non-starting engines, overheating, broken suspensions, dead alternators, locked brakes, or highway immobilization where roadside repair is unsafe or impractical.",
        icon: "zap",
      },
      {
        id: "damage-free-loading",
        title: "Damage-Free Loading Protocol",
        description:
          "Our hydraulic slide-bed trucks utilize ultra-shallow angle loading ramps, non-abrasive soft wheel straps, and electric recovery winches to protect your chassis and alloy wheels.",
        icon: "shield-check",
      },
      {
        id: "flexible-destination",
        title: "Flexible Destination Drop-off",
        description:
          "Whether you want the vehicle taken to your local specialist dealer, your preferred independent garage, an insurance inspection centre, or your home driveway.",
        icon: "map-pin",
      },
    ],
    image: {
      src: "/images/service-detail/breakdown-recovery-spec.jpg",
      alt: "Range Rover Velar safely loaded onto a Wick Recovery ultra-low approach flatbed truck on a UK motorway",
    },
    imageBadge: {
      eyebrow: "FLEET STANDARD",
      title: "Ultra-Low Approach Recovery Bed",
      description:
        "Engineered for prestige cars, sports coupes, standard hatchbacks, and heavy all-wheel-drive SUVs with zero bodywork contact.",
    },
  },
  process: {
    eyebrow: "STRUCTURED ROADSIDE PROTOCOL",
    title: "How Breakdown Recovery Works",
    subtitle:
      "A clear 3-step process designed to remove stress and secure both you and your vehicle quickly and safely.",
    steps: [
      {
        id: "step-01",
        number: "01",
        title: "Request Assistance",
        description:
          "Contact our 24/7 recovery desk by telephone or WhatsApp. Provide your location coordinates, vehicle make/model, and nature of the breakdown.",
        actionLabel: "Instant Call Intake",
        actionHref: "tel:01375 531355",
        icon: "phone",
      },
      {
        id: "step-02",
        number: "02",
        title: "Discuss Recovery Plan",
        description:
          "Our operator verifies the destination, checks passenger seating requirements in the recovery cab, and assigns the appropriate flatbed unit with estimated arrival timing.",
        actionLabel: "Transparent Dispatch",
        actionHref: "/contact",
        icon: "clipboard-list",
      },
      {
        id: "step-03",
        number: "03",
        title: "Secure Loading & Transit",
        description:
          "Our technician secures the vehicle using 4-point wheel lasso straps. Passengers travel safely in the heated cab directly to your chosen repairer or address.",
        actionLabel: "Safe Delivery Complete",
        icon: "arrow-left-right",
      },
    ],
  },
  gallery: {
    eyebrow: "FIELD PHOTOGRAPHY",
    title: "Breakdown Recovery Gallery & Equipment",
    subtitle:
      "Explore our modern fleet, roadside operations, professional operators, and careful vehicle handling.",
    autoSlideIntervalMs: 4500,
    featuredSlides: [
      {
        id: "night-motorway",
        badge: "FEATURED OPERATION",
        title: "Night-Time Motorway Incident Clearance",
        description:
          "High-visibility amber beacon deployment and hydraulic slide bed clearance under controlled hard-shoulder safety procedures.",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt:
          "Recovery truck loading a silver hatchback on the M6 motorway at dusk",
      },
      {
        id: "wheel-securing",
        badge: "ZERO-SCRAPE PROTOCOL",
        title: "4-Point Wheel Lasso Anchoring",
        description:
          "Non-abrasive soft wheel straps safeguard alloy rims and delicate active suspension systems during transit.",
        imageSrc: "/images/gallery/lasso-anchoring.jpg",
        imageAlt: "Technician securing a vehicle with soft-tie wheel lassos",
      },
      {
        id: "en-route-transit",
        badge: "INTERCITY TRANSPORT",
        title: "Long-Distance Flatbed Repatriation",
        description:
          "Insured point-to-point transport for prestige SUVs, EVs, and commercial vans across the UK motorway network.",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Range Rover Velar loaded onto a recovery flatbed truck",
      },
    ],
    cards: [
      {
        id: "card-motorway-unit",
        title: "Motorway Recovery Unit",
        subtitle: "Rapid tilt-and-slide recovery bed",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Motorway recovery unit loading a hatchback",
      },
      {
        id: "card-wheel-securing",
        title: "Wheel Securing Procedure",
        subtitle: "Certified damage-free tie-downs",
        imageSrc: "/images/gallery/lasso-anchoring.jpg",
        imageAlt: "Technician applying wheel lasso tie-downs",
      },
      {
        id: "card-en-route",
        title: "En-Route Vehicle Transit",
        subtitle: "Long-distance and local transit",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Range Rover Velar in transit on flatbed",
      },
      {
        id: "card-workshop-bays",
        title: "Workshop Delivery Bays",
        subtitle: "Direct workshop handover",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Vehicle on hydraulic lift in workshop bay",
      },
    ],
  },
  standards: {
    eyebrow: "SERVICE STANDARDS",
    title: "Why Motorists Rely On Wick Recovery For Breakdown Assistance",
    description:
      "We understand the stress and safety concerns that accompany vehicle immobilization. Our roadside operations are designed around four foundational commitments:",
    commitments: [
      {
        id: "swift-coordination",
        title: "Swift Live Coordination",
        description:
          "Live dispatch updates, clear estimated arrival times, and telephone contact with the operator handling your call.",
        icon: "clock",
      },
      {
        id: "damage-free-guarantee",
        title: "Damage-Free Guarantee",
        description:
          "Full flatbed winching ensures no dragged tyres, bumper scrapes, or transmission wear during the recovery process.",
        icon: "shield",
      },
      {
        id: "passenger-accompaniment",
        title: "Passenger Accompaniment",
        description:
          "Clean, climate-controlled crew cabs allow up to two or three stranded passengers to ride with the recovery vehicle safely.",
        icon: "users",
      },
      {
        id: "transparent-quotations",
        title: "Transparent Quotations",
        description:
          "Clear upfront pricing agreed before dispatch with no hidden roadside mileage surcharges or unexpected recovery fees.",
        icon: "credit-card",
      },
    ],
    safetyNotice: {
      eyebrow: "ROADSIDE SAFETY NOTICE",
      title: "While Waiting for Your Recovery Truck",
      rules: [
        {
          id: "exit-passenger-side",
          lead: "Exit on the passenger side",
          detail: "Never stand or exit your vehicle into live traffic lanes.",
        },
        {
          id: "safety-barrier",
          lead: "Move behind the safety barrier",
          detail:
            "On dual carriageways or motorways, wait up the embankment behind the crash rail.",
        },
        {
          id: "hazard-lights",
          lead: "Keep hazard lights switched on",
          detail: "Make your stationary car visible to oncoming traffic.",
        },
        {
          id: "phone-charged",
          lead: "Keep your mobile phone charged",
          detail: "Maintain communication with our incident controller until arrival.",
        },
      ],
      ctaLabel: "Call for Recovery",
      ctaHref: "tel:01375 531355",
    },
  },

  overview: {
    columns: [
      {
        id: "towing-recovery-services",
        headingLine1: "Professional Car Towing &",
        headingLine2Prefix: "Recovery",
        headingHighlight: "Services",
        headingSuffix: ".",
        description:
          "Whether you're dealing with an unexpected breakdown, an accident, or need to transport your vehicle to another location, our professional car towing and recovery services are here to help. We provide reliable, safe, and efficient recovery solutions tailored to your needs, ensuring your vehicle is handled with care from collection to delivery. Our goal is to make every recovery as smooth and stress-free as possible through dependable assistance, professional service, and a commitment to customer satisfaction. From local towing to long-distance vehicle transportation, you can count on us to get your vehicle where it needs to be, safely and securely.",
      },
      {
        id: "reliable-solutions",
        headingLine1: "Reliable Car Recovery",
        headingLine2Prefix: "Solutions",
        headingHighlight: "You Can Trust",
        headingSuffix: ".",
        description:
          "When your vehicle breaks down or an unexpected situation leaves you stranded, our professional car recovery and towing services are here to help. We provide dependable solutions for roadside breakdowns, accident recovery, and vehicle transportation, ensuring your car is handled with care and professionalism at every step. Whether you need a quick local tow or long-distance vehicle transport, our focus is on delivering a safe, smooth, and hassle-free experience. With a commitment to reliability, customer satisfaction, and quality service, we make getting your vehicle to its destination easier and more convenient.",
      },
    ],
  },
  coverage: {
    eyebrow: "OPERATIONAL COVERAGE",
    title: "Find Breakdown Recovery in Your Area",
    subtitle:
      "Enter your location or postcode to check fleet availability and primary motorway response hubs.",
    placeholder: "Enter town or postcode (e.g. M25 J10, Guildford, Dartford)...",
    buttonLabel: "Search",
    defaultStatusText: "Search Area is Covered!",
    coveredStatusPrefix: "Area is Covered",
    hubs: [
      {
        id: "greater-london",
        name: "Greater London",
        status: "Active Patrol",
        tone: "emerald",
        href: "/areas",
      },
      {
        id: "m25-orbital",
        name: "M25 Orbital",
        status: "Dedicated Units",
        tone: "emerald",
        href: "/areas",
      },
      {
        id: "surrey-hub",
        name: "Surrey Hub",
        status: "Active Fleet",
        tone: "emerald",
        href: "/areas",
      },
      {
        id: "kent-m20-m2",
        name: "Kent & M20/M2",
        status: "Active Patrol",
        tone: "emerald",
        href: "/areas",
      },
      {
        id: "m1-m4-links",
        name: "M1 & M4 Links",
        status: "Active Fleet",
        tone: "emerald",
        href: "/areas",
      },
      {
        id: "nationwide-transit",
        name: "Nationwide Transit",
        status: "Scheduled / Urgent",
        tone: "blue",
        href: "/areas",
      },
    ],
  },
  
};