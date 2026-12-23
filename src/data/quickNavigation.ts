export type QuickNavIconName = "map" | "gallery" | "badge";

export interface QuickNavigationItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: QuickNavIconName;
}

export const quickNavigationData: QuickNavigationItem[] = [
  {
    id: "explore-recovery-areas",
    title: "Explore Recovery Areas",
    description:
      "Check our local dispatch hubs across all counties, major motorways, and inner London congestion routes.",
    ctaLabel: "View Coverage Map",
    href: "/areas",
    icon: "map",
  },
  {
    id: "view-our-gallery",
    title: "View Our Gallery",
    description:
      "See real photos of our high-specification fleet, specialist winching operations, and workshop bays.",
    ctaLabel: "Browse Recovery Fleet",
    href: "/gallery",
    icon: "gallery",
  },
  {
    id: "learn-about-wick-recovery",
    title: "Learn About Wick Recovery",
    description:
      "Discover our founding story, rigorous technician certifications, and zero-compromise safety mission.",
    ctaLabel: "Read About Us",
    href: "/about",
    icon: "badge",
  },
];