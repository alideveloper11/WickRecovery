import type { AreaDetailRecord } from "@/data/areaDetailData";

export const greaterLondonArea: AreaDetailRecord = {
  slug: "greater-london",
  name: "Greater London",
  metaTitle: "Vehicle Recovery in Greater London | Wick Recovery",
  metaDescription:
    "24/7 emergency breakdown recovery, ULEZ & DVS compliant flatbeds, and rapid incident clearance across all 32 London boroughs and the M25 orbit.",
  hero: {
    eyebrow: "REGIONAL RECOVERY HUB — GREATER LONDON & M25 ORBIT",
    titlePrefix: "Vehicle Recovery in",
    titleHighlight: "Greater London",
    description:
      "Emergency breakdown extraction, multi-vehicle urban transit, and specialist logistics across all 32 London boroughs. Rapid response units staged continuously for congested arteries and low-emission zones.",
    primaryButton: {
      text: "Call for Recovery",
      href: "tel:01375 531355",
    },
    secondaryButton: {
      text: "Explore Our Services",
      href: "/#services",
    },
    image: {
      src: "/images/area-detail/greater-london-hero.jpg",
      alt: "Recovery vehicle operating at dusk near Big Ben and Westminster Bridge in Greater London",
    },
    metrics: [
      {
        id: "ulez-dvs",
        title: "ULEZ & DVS",
        subtitle: "Fully Compliant Fleet",
        icon: "shield",
      },
      {
        id: "urban-eta",
        title: "SUB-45 MIN AVG",
        subtitle: "Rapid Urban ETA",
        icon: "clock",
      },
      {
        id: "spec-lift",
        title: "TILT-TRAY & SPEC-LIFT",
        subtitle: "Low-Clearance Capable",
        icon: "truck",
      },
    ],
    showcaseImage: {
      src: "/images/area-detail/greater-london-engineering.jpg",
      alt: "Technician securing a vehicle onto a flatbed recovery truck on a UK motorway",
    },
    showcaseTitle: "Greater London & M25 Patrol Coverage",
    showcaseSubtitle:
      "ULEZ & DVS compliant tilt-tray units staged across all 32 boroughs.",
  },
  engineering: {
    eyebrow: "STRATEGIC URBAN CLEARANCE & LOGISTICS",
    title: "Engineering Solutions for London's Most Complex Road Networks",
    description:
      "Operating recovery operations inside Greater London requires more than ordinary tow rigs. With strict red route restrictions, extensive low emission compliance criteria, basement multi-storey parking facilities, and relentless congestion, Wick Recovery executes urban breakdown recoveries through a modern, specialized fleet.",
    capabilities: [
      {
        id: "congestion-navigation",
        title: "Congestion Navigation",
        description:
          "Dynamic GPS routing tailored for TfL Red Routes and time-sensitive bus lane clearance permissions.",
        icon: "route",
      },
      {
        id: "dedicated-rapid-patrols",
        title: "Dedicated Rapid Patrols",
        description:
          "Staged recovery trucks pre-positioned at orbital junctions across North and South Circular corridors.",
        icon: "map-pin",
      },
      {
        id: "underground-extraction",
        title: "Underground Extraction",
        description:
          "Low-profile spec-lift equipment designed specifically for multi-storey residential and commercial basements.",
        icon: "building",
      },
      {
        id: "transparent-quoting",
        title: "Transparent Quoting",
        description:
          "Clear fixed pricing factoring in congestion fees, mileage, and vehicle categorization without hidden surcharges.",
        icon: "receipt",
      },
    ],
    image: {
      src: "/images/area-detail/greater-london-engineering.jpg",
      alt: "Technician securing a blue hatchback onto a flatbed recovery truck on a UK motorway",
    },
    imageCaption: {
      title: "Certified Tilt-Tray Securement",
      description:
        "Technicians follow stringent British vehicle transport protocols with high-strength synthetic wheel lashings and zero-chassis stress winching.",
    },
  },
  directory: {
    eyebrow: "COMPREHENSIVE REGIONAL COVERAGE",
    title: "Greater London Boroughs & Operational Sectors",
    subtitle:
      "Search your borough or postal district. Proposed interface for regional coverage coordination.",
    tabs: [
      { key: "all", label: "All Boroughs (32)" },
      { key: "central-inner", label: "Central & Inner London" },
      { key: "north", label: "North London" },
      { key: "south", label: "South London" },
      { key: "west", label: "West London" },
      { key: "east", label: "East London" },
    ],
    items: [
      {
        id: "westminster",
        name: "Westminster",
        sector: "Central Congestion & Mayfair Corridor",
        tab: "central-inner",
      },
      {
        id: "camden",
        name: "Camden",
        sector: "Euston & Hampstead Access Sector",
        tab: "central-inner",
      },
      {
        id: "islington",
        name: "Islington",
        sector: "Angel & Holloway Arterials",
        tab: "central-inner",
      },
      {
        id: "hackney",
        name: "Hackney",
        sector: "Dalston & Lea Bridge Sector",
        tab: "east",
      },
      {
        id: "tower-hamlets",
        name: "Tower Hamlets",
        sector: "Canary Wharf & A12 Junctions",
        tab: "east",
      },
      {
        id: "greenwich",
        name: "Greenwich",
        sector: "Blackwall Tunnel Approach",
        tab: "south",
      },
      {
        id: "lewisham",
        name: "Lewisham",
        sector: "South Circular A205 Trunk",
        tab: "south",
      },
      {
        id: "southwark",
        name: "Southwark",
        sector: "London Bridge & Elephant & Castle",
        tab: "central-inner",
      },
      {
        id: "lambeth",
        name: "Lambeth",
        sector: "Brixton & Waterloo Corridor",
        tab: "south",
      },
      {
        id: "croydon",
        name: "Croydon",
        sector: "A23 Purley Way & M23 Links",
        tab: "south",
      },
      {
        id: "bromley",
        name: "Bromley",
        sector: "A21 South East Orbital Border",
        tab: "south",
      },
      {
        id: "barnet",
        name: "Barnet",
        sector: "M1 Gateway & A1 Apex Corner",
        tab: "north",
      },
    ],
  },
  network: {
    eyebrow: "TELEMETRY & ARTERIAL MAPPING",
    title: "Greater London Arterial Network Overview",
    subtitle:
      "Real-time logistics monitoring across London's orbital rings and primary dispatch corridors.",
    legend: [
      { id: "m25", label: "M25 / ARTERIAL MOTORWAYS", tone: "red" },
      { id: "circular", label: "NORTH & SOUTH CIRCULAR", tone: "slate" },
      { id: "hub", label: "STRATEGIC HUB NODE", tone: "dot-red" },
    ],
    image: {
      src: "/images/area-detail/greater-london-network-map.jpg",
      alt: "Regional UK road network map with dispatch pins highlighting London and corridor hubs",
    },
    nodes: [
      {
        id: "london-hub",
        label: "Greater London Hub",
        eta: "Avg ETA: 28 min",
        xPercent: 72,
        yPercent: 73,
      },
      {
        id: "m1-corridor",
        label: "M1 / M40 Corridor",
        eta: "Avg ETA: 34 min",
        xPercent: 56,
        yPercent: 48,
      },
      {
        id: "east-gateway",
        label: "M11 / A12 Gateway",
        eta: "Avg ETA: 31 min",
        xPercent: 84,
        yPercent: 44,
      },
    ],
  },
  services: {
    eyebrow: "OUR VEHICLE RECOVERY SERVICES",
    title: "Full-Spectrum Automotive Recovery in Greater London",
    subtitle:
      "Specialized transport, damage-free recovery, and rapid mechanical dispatch throughout the capital.",
    ctaLabel: "Learn More Details",
    items: [
      {
        id: "breakdown-recovery",
        badge: "24/7 Available",
        category: "URBAN RESPONSE",
        title: "Breakdown Recovery",
        description:
          "Stranded due to mechanical breakdown, alternator failure, or electrical cut-outs on busy London roads. Safe passenger extraction and immediate transit.",
        href: "/services/breakdown-recovery",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Flatbed recovery truck loading a vehicle on a wet urban road",
        icon: "truck",
      },
      {
        id: "accident-recovery",
        badge: "Priority Incident",
        category: "COLLISION CLEARING",
        title: "Accident Recovery",
        description:
          "Full scene clearance for collided vehicles, locked wheels, and disabled steering. Coordinated recovery alongside emergency services and insurance assessors.",
        href: "/services/accident-recovery",
        imageSrc: "/images/area-detail/greater-london-engineering.jpg",
        imageAlt: "Operator securing a damaged vehicle onto a recovery flatbed",
        icon: "triangle-alert",
      },
      {
        id: "emergency-recovery",
        badge: "Rapid Response",
        category: "URGENT HAZARD",
        title: "Emergency Recovery",
        description:
          "Critical extraction from live traffic lanes, bridges, tunnels, or high-risk motorway shoulders where immediate clearance is paramount for driver safety.",
        href: "/services/emergency-recovery",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Emergency recovery truck attending a live carriageway incident",
        icon: "siren",
      },
      {
        id: "tow-truck-service",
        badge: "Low Clearance",
        category: "URBAN TOWING",
        title: "Tow Truck Service",
        description:
          "Versatile spec-lift tow vehicles able to access tight residential alleys, height-restricted underground carparks, and multi-storey commercial garages.",
        href: "/services/tow-truck-service",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Low-clearance recovery truck near Westminster in London",
        icon: "anchor",
      },
      {
        id: "motorway-recovery",
        badge: "High Speed Roads",
        category: "HIGHWAYS & ORBIT",
        title: "Motorway Recovery (M25 & M4)",
        description:
          "Specialized highway response covering the entire M25 perimeter, M4 Heathrow link, M11, and A1(M). Fast arrival adhering to strict National Highways protocols.",
        href: "/services/motorway-recovery",
        imageSrc: "/images/gallery/lasso-anchoring.jpg",
        imageAlt: "Motorway recovery unit operating on a multi-lane UK highway",
        icon: "route",
      },
      {
        id: "roadside-assistance",
        badge: "On-Scene Repair",
        category: "MOBILE TECHNICAL",
        title: "Roadside Assistance",
        description:
          "On-scene battery boost, flat tyre fitting, wrong fuel draining, and computer diagnostics to get your vehicle back on London's roads without full recovery whenever possible.",
        href: "/services/roadside-assistance",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Technicians inspecting a vehicle on a hydraulic lift",
        icon: "wrench",
      },
    ],
  },
  protocol: {
    eyebrow: "STREAMLINED PROTOCOL",
    title: "From Roadside Intake to Safe Delivery in Greater London",
    subtitle:
      "Our dispatch desk coordinates instantaneous unit allocation so you remain informed from call to destination drop-off.",
    stepIntervalMs: 2600,
    steps: [
      {
        id: "step-01",
        number: "01",
        eyebrow: "STEP 01 — CONTACT & INTAKE",
        title: "Contact Wick Recovery",
        description:
          "Call our toll-free incident desk (01375 531355). Provide your exact London location, vehicle registration number, and description of the roadside issue.",
      },
      {
        id: "step-02",
        number: "02",
        eyebrow: "STEP 02 — DISPATCH & LIVE TRACKING",
        title: "Discuss Recovery Plan",
        description:
          "We confirm fixed transparent pricing and allocate the closest ULEZ-compliant tilt-tray truck with live SMS telemetry and driver ETA tracking.",
      },
      {
        id: "step-03",
        number: "03",
        eyebrow: "STEP 03 — SECURE TRANSIT",
        title: "Transit to Destination",
        description:
          "Your vehicle is loaded using damage-free straps and securely delivered to your chosen London garage, main dealership, home driveway, or holding facility.",
      },
    ],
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
  operationsGallery: {
    eyebrow: "FIELD OPERATIONS SHOWCASE",
    title: "London Recovery Operations Gallery",
    subtitle:
      "Visual overview of urban vehicle assistance, transport operations, and roadside recovery equipment.",
    items: [
      {
        id: "urban-extraction",
        label: "CENTRAL LONDON",
        title: "Urban Roadside Extraction",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Recovery truck operating near Big Ben in Central London",
      },
      {
        id: "multi-vehicle-transit",
        label: "M25 ORBITAL JUNCTION",
        title: "Multi-Vehicle Highway Transit",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Range Rover Velar loaded onto a flatbed recovery truck",
      },
      {
        id: "night-clearance",
        label: "A40 / NORTH CIRCULAR",
        title: "Night-Time Incident Clearance",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Night-time motorway incident clearance on the M6",
      },
      {
        id: "handover-workshop",
        label: "LONDON SERVICE HUB",
        title: "Professional Handover & Workshop",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Technicians inspecting a vehicle on a hydraulic lift",
      },
      {
        id: "wheel-securement",
        label: "ZERO-SCRAPE PROTOCOL",
        title: "Certified Wheel Securement",
        imageSrc: "/images/gallery/lasso-anchoring.jpg",
        imageAlt: "Operator securing a vehicle with soft-tie wheel lassos",
      },
    ],
  },
};