export type ReviewCategory =
  | "All Reviews (480+)"
  | "Breakdown Recovery"
  | "Motorway Clearance"
  | "EV & Prestige Transport"
  | "Commercial & Fleet"
  | "Accident Recovery";

export interface MotoristReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  category: Exclude<ReviewCategory, "All Reviews (480+)">;
  categoryLabel: string;
  quote: string;
  calloutId: string;
  timeAgo: string;
}

export interface VerifiedMotoristLogsData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  categories: ReviewCategory[];
  loadMoreLabel: string;
  reviews: MotoristReviewItem[];
}

export const verifiedMotoristLogsData: VerifiedMotoristLogsData = {
  eyebrow: "COMPREHENSIVE FEEDBACK CATALOG",
  heading: "Verified Motorist Logs",
  subtitle:
    "Filter customer reviews by specific incident nature and service branch.",
  categories: [
    "All Reviews (480+)",
    "Breakdown Recovery",
    "Motorway Clearance",
    "EV & Prestige Transport",
    "Commercial & Fleet",
    "Accident Recovery",
  ],
  loadMoreLabel: "Load More Verified Reviews",
  reviews: [
    {
      id: "wk-8941",
      author: "Mark Crawford",
      location: "M25 Orbital Corridor",
      rating: 5,
      category: "Motorway Clearance",
      categoryLabel: "MOTORWAY CLEARANCE",
      quote:
        "Night-time tyre blowout on the M25 shoulder. Arrived within 25 minutes with full amber warning lighting. Strapped wheels with soft-tie lasso without touching rims.",
      calloutId: "#WK-8941",
      timeAgo: "2 days ago",
    },
    {
      id: "wk-8920",
      author: "Claire Pemberton",
      location: "A3 Guildford Hub",
      rating: 5,
      category: "EV & Prestige Transport",
      categoryLabel: "EV & PRESTIGE",
      quote:
        "Broken down with my Range Rover. They deployed an all-wheel drive tilt bed and handled the air suspension with expert care. Technician was courteous and knowledgeable.",
      calloutId: "#WK-8920",
      timeAgo: "4 days ago",
    },
    {
      id: "wk-8894",
      author: "David Thome",
      location: "M4 Reading Interlink",
      rating: 5,
      category: "Breakdown Recovery",
      categoryLabel: "BREAKDOWN RECOVERY",
      quote:
        "Suspension collapsed before Junction 11. Clear upfront pricing quoted on phone, no unexpected hidden recovery surcharges. Exactly what you need in an emergency.",
      calloutId: "#WK-8894",
      timeAgo: "1 week ago",
    },
    {
      id: "wk-8871",
      author: "Tariq Ahmed",
      location: "Heathrow M4/A30 Hub",
      rating: 5,
      category: "Accident Recovery",
      categoryLabel: "ACCIDENT RECOVERY",
      quote:
        "Blowing tyre and suspension damage near Heathrow. Friendly driver, clean passenger cab, dropped directly at my specialist repairer without hassle.",
      calloutId: "#WK-8871",
      timeAgo: "1 week ago",
    },
    {
      id: "wk-8840",
      author: "Michael Sterling",
      location: "North Circular A406",
      rating: 5,
      category: "Commercial & Fleet",
      categoryLabel: "COMMERCIAL & FLEET",
      quote:
        "Alternator failed during rush hour. Fast dispatch, driver knew exactly how to navigate London red routes without delay and got my delivery van moving quickly.",
      calloutId: "#WK-8840",
      timeAgo: "2 weeks ago",
    },
    {
      id: "wk-8812",
      author: "Emma Watson",
      location: "Surrey & M3 Gateway",
      rating: 5,
      category: "Breakdown Recovery",
      categoryLabel: "BREAKDOWN RECOVERY",
      quote:
        "Stranded with children on the hard shoulder. The controller stayed on the phone until the truck pulled up behind us. Professional, reassuring, and exceptionally swift.",
      calloutId: "#WK-8812",
      timeAgo: "2 weeks ago",
    },
  ],
};