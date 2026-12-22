export interface CustomerReviewItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  timeAgo: string;
  serviceTag: string;
  rating: number;
  quote: string;
  verifiedLabel?: string;
}

export const customerReviewsData: CustomerReviewItem[] = [
  {
    id: "david-richardson",
    name: "David Richardson",
    initials: "DR",
    avatarBg: "#111827",
    timeAgo: "2 days ago",
    serviceTag: "M25 Breakdown",
    rating: 5,
    quote:
      "Broken down in torrential rain on the hard shoulder near junction 9. Wick Recovery were on-scene within 25 minutes. The driver was immensely calm, secured my Audi with soft straps, and took me and my vehicle straight home.",
  },
  {
    id: "sarah-campbell",
    name: "Sarah Campbell",
    initials: "SC",
    avatarBg: "#EA580C",
    timeAgo: "1 week ago",
    serviceTag: "Classic Car Transport",
    rating: 5,
    quote:
      "Used Wick Recovery for a specialist transport job moving a restored 1972 Porsche 911. The low-approach tilt tray handled the car without a millimeter of scraping. Complete transparency throughout.",
  },
  {
    id: "markus-taylor",
    name: "Markus Taylor",
    initials: "MT",
    avatarBg: "#334155",
    timeAgo: "3 weeks ago",
    serviceTag: "EV Roadside Assistance",
    rating: 5,
    quote:
      "My Tesla Model Y experienced a total high-voltage shutdown. The operator had proper wheel skates and dollies to load the locked wheels without dragging the transmission. Professional and courteous.",
  },
  {
    id: "hannah-patel",
    name: "Hannah Patel",
    initials: "HP",
    avatarBg: "#1E293B",
    timeAgo: "1 month ago",
    serviceTag: "Dealer Relay",
    rating: 5,
    quote:
      "Fast dispatch updates, spotless flatbed equipment, and zero hassle on an inter-branch handover. Our go-to recovery partner whenever timing matters.",
  },
];