import type { AreaDetailRecord } from "@/data/areaDetailData";

export const graysArea: AreaDetailRecord = {
  slug: "grays",
  name: "Grays",
  metaTitle: "Vehicle Recovery in Grays | Wick Recovery",
  metaDescription:
    "24/7 emergency breakdown recovery, flatbed towing, and rapid incident clearance across Grays, Lakeside, West Thurrock, A13, and M25 J30–J31.",
  hero: {
    eyebrow: "PRIMARY DISPATCH HUB — GRAYS, THURROCK & M25 J30–J31",
    titlePrefix: "Vehicle Recovery in",
    titleHighlight: "Grays",
    description:
      "Rapid emergency breakdown extraction, flatbed vehicle transport, and specialist roadside assistance across Grays, Lakeside, West Thurrock, and surrounding A13 corridors. Units staged locally for fast dispatch day and night.",
    primaryButton: {
      text: "Call for Recovery",
      href: "tel:01375531355",
    },
    secondaryButton: {
      text: "Explore Our Services",
      href: "/#services",
    },
    image: {
      src: "/images/area-detail/grays-hero.jpg",
      alt: "Wick Recovery flatbed truck operating along the A13 corridor near Grays and Thurrock",
    },
    metrics: [
      {
        id: "local-hub",
        title: "RM17 & RM20 HUB",
        subtitle: "Locally Staged Fleet",
        icon: "shield",
      },
      {
        id: "grays-eta",
        title: "15–30 MIN AVG",
        subtitle: "Rapid Local ETA",
        icon: "clock",
      },
      {
        id: "spec-lift",
        title: "TILT-TRAY & SPEC-LIFT",
        subtitle: "Cars, SUVs & Vans",
        icon: "truck",
      },
    ],
    showcaseImage: {
      src: "/images/area-detail/greater-london-engineering.jpg",
      alt: "Technician securing a vehicle onto a flatbed recovery truck near Grays",
    },
    showcaseTitle: "Grays, Lakeside & A13 Patrol Coverage",
    showcaseSubtitle:
      "24/7 tilt-tray recovery units staged near Hedley Avenue, A13 & M25 J30–J31.",
  },
  engineering: {
    eyebrow: "LOCAL ROADSIDE CLEARANCE & LOGISTICS",
    title: "Built for Grays, Lakeside & High-Speed Thurrock Corridors",
    description:
      "Operating vehicle recovery in Grays means navigating heavy retail traffic around Lakeside, commercial HGV flows along the A13 and A1089, and high-speed motorway junctions at M25 J30–J31. Wick Recovery deploys modern flatbed and spec-lift trucks directly from our Thurrock base for fast, damage-free extraction.",
    capabilities: [
      {
        id: "a13-m25-routing",
        title: "A13 & M25 Rapid Routing",
        description:
          "Dynamic local routing bypassing Dartford Crossing queues and Lakeside congestion for faster arrival times.",
        icon: "route",
      },
      {
        id: "dedicated-thurrock-patrols",
        title: "Dedicated Grays Patrols",
        description:
          "Recovery trucks pre-positioned around RM17, RM20, Hedley Avenue, and West Thurrock industrial estates.",
        icon: "map-pin",
      },
      {
        id: "car-park-extraction",
        title: "Retail & Multi-Storey Access",
        description:
          "Low-profile spec-lift equipment suitable for tight residential streets and multi-storey car parks at Lakeside.",
        icon: "building",
      },
      {
        id: "transparent-quoting",
        title: "Transparent Fixed Quoting",
        description:
          "Clear upfront pricing based on distance and vehicle type with no surprise call-out charges.",
        icon: "receipt",
      },
    ],
    image: {
      src: "/images/area-detail/greater-london-engineering.jpg",
      alt: "Technician securing a vehicle onto a flatbed recovery truck on a UK road",
    },
    imageCaption: {
      title: "Certified Tilt-Tray Securement",
      description:
        "Technicians follow strict UK vehicle transport protocols using soft-tie wheel lashings and low-angle winching for zero-damage loading.",
    },
  },
  directory: {
    eyebrow: "COMPREHENSIVE LOCAL COVERAGE",
    title: "Grays Districts & Surrounding Operational Sectors",
    subtitle:
      "Browse local neighbourhoods, retail hubs, and major road corridors covered from our Grays base.",
    tabs: [
      { key: "all", label: "All Sectors (12)" },
      { key: "grays-central", label: "Grays Central" },
      { key: "west-thurrock", label: "West Thurrock & Lakeside" },
      { key: "east-thurrock", label: "Chafford & East" },
      { key: "corridors", label: "A13 & M25 Corridors" },
    ],
    items: [
      {
        id: "grays-town-centre",
        name: "Grays Town Centre",
        sector: "RM17 High Street & Station Approach",
        tab: "grays-central",
      },
      {
        id: "little-thurrock",
        name: "Little Thurrock",
        sector: "Southend Road & Rectory Road Sector",
        tab: "grays-central",
      },
      {
        id: "blackshots",
        name: "Blackshots",
        sector: "Blackshots Lane & A1013 Trunk",
        tab: "grays-central",
      },
      {
        id: "badgers-dene",
        name: "Badgers Dene",
        sector: "Residential Access & Lodge Lane",
        tab: "grays-central",
      },
      {
        id: "west-thurrock",
        name: "West Thurrock",
        sector: "Hedley Avenue & Industrial Estates",
        tab: "west-thurrock",
      },
      {
        id: "lakeside",
        name: "Lakeside Shopping Centre",
        sector: "Retail Park & Multi-Storey Extraction",
        tab: "west-thurrock",
      },
      {
        id: "south-stifford",
        name: "South Stifford",
        sector: "London Road & Stoneness Roundabout",
        tab: "west-thurrock",
      },
      {
        id: "chafford-hundred",
        name: "Chafford Hundred",
        sector: "Drake Road & Burghley Road Sector",
        tab: "east-thurrock",
      },
      {
        id: "north-stifford",
        name: "North Stifford",
        sector: "Stifford Clays & A13 Access Links",
        tab: "east-thurrock",
      },
      {
        id: "chadwell-st-mary",
        name: "Chadwell St Mary",
        sector: "A1089 Tilbury Docks Approach",
        tab: "east-thurrock",
      },
      {
        id: "m25-j30-j31",
        name: "M25 Junctions 30–31",
        sector: "QE2 Bridge & Thurrock Orbital Link",
        tab: "corridors",
      },
      {
        id: "a13-corridor",
        name: "A13 Thurrock Corridor",
        sector: "Rainham to Stanford-le-Hope Trunk",
        tab: "corridors",
      },
    ],
  },
  network: {
    eyebrow: "TELEMETRY & ARTERIAL MAPPING",
    title: "Grays & Thurrock Arterial Network Overview",
    subtitle:
      "Real-time dispatch monitoring across Grays, Lakeside, A13, A1089, and M25 J30–J31.",
    legend: [
      { id: "m25-a13", label: "M25 / A13 ARTERIAL CORRIDORS", tone: "red" },
      { id: "local", label: "A1089 / A126 / A1013 LINKS", tone: "slate" },
      { id: "hub", label: "GRAYS DISPATCH NODE", tone: "dot-red" },
    ],
    image: {
      src: "/images/area-detail/greater-london-network-map.jpg",
      alt: "Regional road network map highlighting Grays, Lakeside, A13, and M25 J30–J31 hubs",
    },
    nodes: [
      {
        id: "grays-hub",
        label: "Grays / RM20 Hub",
        eta: "Avg ETA: 18 min",
        xPercent: 72,
        yPercent: 73,
      },
      {
        id: "lakeside-m25",
        label: "Lakeside / M25 J30",
        eta: "Avg ETA: 20 min",
        xPercent: 56,
        yPercent: 48,
      },
      {
        id: "tilbury-a1089",
        label: "A13 / A1089 Gateway",
        eta: "Avg ETA: 22 min",
        xPercent: 84,
        yPercent: 44,
      },
    ],
  },
  services: {
    eyebrow: "OUR VEHICLE RECOVERY SERVICES",
    title: "Full-Spectrum Automotive Recovery in Grays",
    subtitle:
      "Specialized flatbed transport, damage-free recovery, and rapid roadside dispatch throughout Grays and Thurrock.",
    ctaLabel: "Learn More Details",
    items: [
      {
        id: "breakdown-recovery",
        badge: "24/7 Available",
        category: "LOCAL RESPONSE",
        title: "Breakdown Recovery",
        description:
          "Stranded due to mechanical failure, dead battery, or electrical fault in Grays or Lakeside. Fast passenger extraction and secure onward transport.",
        href: "/services/breakdown-recovery",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Flatbed recovery truck loading a vehicle on a local road in Grays",
        icon: "truck",
      },
      {
        id: "accident-recovery",
        badge: "Priority Incident",
        category: "COLLISION CLEARING",
        title: "Accident Recovery",
        description:
          "Safe scene clearance for collision-damaged vehicles, locked wheels, and disabled steering across Grays, London Road, and A13 junctions.",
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
          "Immediate extraction from live traffic lanes, roundabouts, slip roads, and high-risk shoulders around M25 J30–J31 and the QE2 Bridge approach.",
        href: "/services/emergency-recovery",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Emergency recovery truck attending a live carriageway incident",
        icon: "siren",
      },
      {
        id: "tow-truck-service",
        badge: "Low Clearance",
        category: "LOCAL TOWING",
        title: "Tow Truck Service",
        description:
          "Versatile spec-lift and flatbed trucks capable of navigating residential streets in Chafford Hundred, industrial yards, and Lakeside car parks.",
        href: "/services/tow-truck-service",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Low-clearance recovery truck assisting a motorist in Thurrock",
        icon: "anchor",
      },
      {
        id: "motorway-recovery",
        badge: "High Speed Roads",
        category: "M25 & A13",
        title: "Motorway Recovery (M25 & A13)",
        description:
          "Dedicated highway recovery covering M25 J29–J31, A13, A1089, and Dartford Crossing approaches with rapid arrival and full safety protocols.",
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
          "On-scene jump starts, flat tyre changes, lockouts, and basic diagnostics across Grays so you can get moving again without a full tow when possible.",
        href: "/services/roadside-assistance",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Technicians inspecting a vehicle on a hydraulic lift",
        icon: "wrench",
      },
    ],
  },
  protocol: {
    eyebrow: "STREAMLINED PROTOCOL",
    title: "From Roadside Intake to Safe Delivery in Grays",
    subtitle:
      "Our local dispatch desk coordinates immediate unit allocation so you stay informed from your first call to drop-off.",
    stepIntervalMs: 2600,
    steps: [
      {
        id: "step-01",
        number: "01",
        eyebrow: "STEP 01 — CONTACT & INTAKE",
        title: "Contact Wick Recovery",
        description:
          "Call our 24/7 dispatch desk (01375 531355). Share your exact Grays or Thurrock location, vehicle registration, and a brief description of the issue.",
      },
      {
        id: "step-02",
        number: "02",
        eyebrow: "STEP 02 — DISPATCH & ETA",
        title: "Discuss Recovery Plan",
        description:
          "We confirm clear fixed pricing and dispatch the closest available flatbed truck from our Grays hub with live ETA updates.",
      },
      {
        id: "step-03",
        number: "03",
        eyebrow: "STEP 03 — SECURE TRANSIT",
        title: "Transit to Destination",
        description:
          "Your vehicle is loaded using soft-tie wheel straps and safely delivered to your chosen local garage, home driveway, or nationwide destination.",
      },
    ],
  },
  overview: {
    columns: [
      {
        id: "towing-recovery-services",
        headingLine1: "Professional Car Towing &",
        headingLine2Prefix: "Recovery in",
        headingHighlight: "Grays",
        headingSuffix: ".",
        description:
          "Whether you're dealing with an unexpected breakdown near Lakeside, an accident on the A13, or need to transport your vehicle across Essex or the UK, our Grays recovery team is ready 24/7. We provide reliable, safe, and efficient recovery solutions tailored to your needs, ensuring your vehicle is handled with care from collection to delivery. Our goal is to make every recovery smooth and stress-free with dependable response times, clear communication, and complete professionalism.",
      },
      {
        id: "reliable-solutions",
        headingLine1: "Reliable Car Recovery",
        headingLine2Prefix: "Solutions",
        headingHighlight: "You Can Trust",
        headingSuffix: ".",
        description:
          "When your vehicle breaks down or leaves you stranded in Grays, West Thurrock, or Chafford Hundred, our local recovery and towing specialists are only minutes away. From roadside jump starts and local garage drops to long-distance vehicle transport, our focus is on delivering a safe, straightforward, and hassle-free experience with transparent pricing and quality care at every step.",
      },
    ],
  },
  operationsGallery: {
    eyebrow: "FIELD OPERATIONS SHOWCASE",
    title: "Grays Recovery Operations Gallery",
    subtitle:
      "Visual overview of local vehicle recovery, flatbed transport, and roadside assistance across Grays and Thurrock.",
    items: [
      {
        id: "urban-extraction",
        label: "GRAYS TOWN CENTRE",
        title: "Local Roadside Extraction",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Recovery technician preparing a vehicle in Grays",
      },
      {
        id: "multi-vehicle-transit",
        label: "M25 J30–J31 CORRIDOR",
        title: "Multi-Vehicle Highway Transit",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "SUV loaded securely onto a flatbed recovery truck",
      },
      {
        id: "night-clearance",
        label: "A13 / THURROCK TRUNK",
        title: "Night-Time Incident Clearance",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Night-time motorway incident clearance on the A13",
      },
      {
        id: "handover-workshop",
        label: "GRAYS SERVICE HUB",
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
  locationMap: {
    eyebrow: "LOCATION",
    heading: "Grays Map and Other Areas",
    mapEyebrow: "AREA MAP",
    mapTitle: "Grays",
    mapSubtitle: "Grays, Essex, UK — M25 J30–J31 & A13 Corridor",
    mapQuery: "Grays, Essex, UK",
    openMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Grays,+Essex,+UK",
    otherEyebrow: "OTHER AREAS",
    otherTitle: "Find another location",
    otherSubtitle:
      "Browse our other area pages to find recovery and towing support for your location.",
    viewAllLabel: "View All Areas",
    viewAllHref: "/areas",
  },
  reviews: {
    eyebrow: "GRAYS FEEDBACK & REPUTATION",
    heading: "What Grays Drivers Say",
    subtitle:
      "Verified reviews from motorists recovered across Grays, Lakeside, A13, and M25 J30–J31.",
    ratingValue: "5.0",
    ratingCaption: "RATED 5.0 BY GRAYS CLIENTS",
    items: [
      {
        id: "grays-rev-1",
        name: "Daniel Carter",
        initials: "DC",
        avatarBg: "#E61A24",
        timeAgo: "3 days ago",
        rating: 5,
        quote:
          "Broke down near Lakeside on a Friday evening. Wick Recovery had a flatbed with me in 20 minutes and got my car straight to my garage in Grays with zero fuss.",
        serviceTag: "Flatbed Recovery · Grays",
      },
      {
        id: "grays-rev-2",
        name: "Priya Sharma",
        initials: "PS",
        avatarBg: "#1D6FD8",
        timeAgo: "1 week ago",
        rating: 5,
        quote:
          "Flat tyre on the A13 westbound just past the Stifford junction. The driver arrived fast, loaded safely, and kept me updated by phone the whole way.",
        serviceTag: "A13 Roadside Recovery",
      },
      {
        id: "grays-rev-3",
        name: "Mark Holloway",
        initials: "MH",
        avatarBg: "#0F766E",
        timeAgo: "2 weeks ago",
        rating: 5,
        quote:
          "Great service from Hedley Avenue. Clear upfront price, friendly operator, and careful soft-tie loading for my BMW.",
        serviceTag: "Breakdown Recovery · RM20",
      },
    ],
  },
  faqs: {
    eyebrow: "GRAYS RECOVERY GUIDANCE",
    heading: "Frequently Asked Questions in Grays",
    subtitle:
      "Quick answers about dispatch times, A13 & M25 J30–J31 call-outs, pricing, and flatbed transport in Grays.",
    defaultOpenId: "grays-eta",
    items: [
      {
        id: "grays-eta",
        question: "How fast can a recovery truck reach me in Grays?",
        answer:
          "Our primary dispatch hub is based locally in Thurrock near Hedley Avenue (RM20), so our average arrival time across Grays Town Centre, Lakeside, Chafford Hundred, and the A13 is 15–30 minutes depending on live traffic.",
      },
      {
        id: "grays-motorway",
        question: "Do you cover breakdowns on M25 J30–J31 and the QE2 Bridge approach?",
        answer:
          "Yes. We provide 24/7 emergency recovery along M25 Junctions 30–31, the A13 Thurrock trunk, A1089 Tilbury Docks approach, and Dartford Crossing slip roads.",
      },
      {
        id: "grays-lakeside",
        question: "Can you recover vehicles from Lakeside multi-storey car parks?",
        answer:
          "Yes. We operate low-profile spec-lift equipment specifically suited for height-restricted multi-storey car parks and tight retail bays around Lakeside Shopping Centre.",
      },
      {
        id: "grays-pricing",
        question: "How is recovery pricing calculated in Grays?",
        answer:
          "We give you a clear, fixed quote over the phone before dispatch based on your exact Grays pickup location, drop-off destination, and vehicle type—with no hidden call-out fees.",
      },
    ],
  },
  
};