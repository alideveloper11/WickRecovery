export interface BlogHeroData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface BlogArticleItem {
  slug: string;
  category: string;
  categoryTone?: "red" | "dark";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
}

export interface LatestInsightsData {
  eyebrow: string;
  title: string;
  badgeText: string;
  ctaLabel?: string;
  articles: BlogArticleItem[];
}

export interface BlogPageData {
  metaTitle: string;
  metaDescription: string;
  hero: BlogHeroData;
  latestInsights: LatestInsightsData;
}
export type SafetyTipIconName =
  | "triangle-alert"
  | "key-round"
  | "map-pin"
  | "clipboard-check";

export type SafetyTipBadgeTone = "rose" | "dark" | "slate" | "red";

export interface RoadsideSafetyTipItem {
  id: string;
  ruleLabel: string;
  title: string;
  description: string;
  icon: SafetyTipIconName;
  badgeTone: SafetyTipBadgeTone;
}

export interface RoadsideSafetyTipsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  tips: RoadsideSafetyTipItem[];
}

export interface BlogPageData {
  metaTitle: string;
  metaDescription: string;
  hero: BlogHeroData;
  latestInsights: LatestInsightsData;
  safetyTips: RoadsideSafetyTipsData;
}

export interface BlogArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
    tone?: "warning" | "info";
  };
}

export interface BlogAuthorInfo {
  name: string;
  role: string;
}

export interface BlogArticleItem {
  slug: string;
  category: string;
  categoryTone?: "red" | "dark";
  title: string;
  subtitle?: string;
  excerpt: string;
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  author?: BlogAuthorInfo;
  keyTakeaways?: string[];
  sections?: BlogArticleSection[];
  relatedSlugs?: string[];
}

export const blogPageData: BlogPageData = {
  metaTitle: "Blog & Roadside Guidance | Wick Recovery",
  metaDescription:
    "Practical vehicle recovery advice, motorway safety protocols, breakdown guidance, and essential motoring tips from Wick Recovery's 24/7 operations team.",
  hero: {
    eyebrow: "KNOWLEDGE BASE & MOTORING GUIDANCE",
    titlePrefix: "Wick Recovery",
    titleHighlight: "Blog",
    description:
      "Practical vehicle recovery advice, motorway safety protocols, breakdown guidance, and essential motoring tips curated by our 24/7 recovery operations team.",
    imageSrc: "/images/blog/blog-hero-bg.jpg",
    imageAlt: "UK motorway lanes at dusk monitored for roadside recovery operations",
  },
  latestInsights: {
    eyebrow: "OPERATIONAL GUIDES",
    title: "Latest Roadside & Recovery Insights",
    badgeText: "Verified by Incident Response Dispatchers",
    ctaLabel: "Read Article",
    articles: [
      {
        slug: "motorway-breakdown-safety-checklist",
        category: "ROADSIDE SAFETY",
        categoryTone: "red",
        title: "What to Do If You Break Down on a UK Motorway: The Critical Steps",
        excerpt:
          "Essential safety actions when stranded on smart motorways, hard shoulders, and high-speed carriageways before professional recovery...",
        date: "14 March 2026",
        readTime: "4 Min Read",
        imageSrc: "/images/service-detail/breakdown-recovery-hero.jpg",
        imageAlt: "Wick Recovery flatbed truck attending a breakdown on a UK carriageway",
      },
      {
        slug: "tilt-and-slide-vs-spec-lift",
        category: "BREAKDOWN RECOVERY",
        categoryTone: "dark",
        title: "Tilt-and-Slide vs Spec-Lift: How We Choose the Right Recovery...",
        excerpt:
          "Understanding the engineering behind low-approach angle flatbeds and spec-lifts for prestige, low-clearance, and commercial...",
        date: "08 March 2026",
        readTime: "5 Min Read",
        imageSrc: "/images/service-detail/breakdown-recovery-spec.jpg",
        imageAlt: "Technician loading a vehicle onto a tilt-and-slide recovery truck",
      },
      {
        slug: "preparing-vehicle-for-winching-and-loading",
        category: "VEHICLE ADVICE",
        categoryTone: "dark",
        title: "Preparing Your Vehicle for Safe Winching and Flatbed Loading",
        excerpt:
          "How steering lock release, neutral gear selection, and emergency handbrake preparation prevent secondary transit damage.",
        date: "28 February 2026",
        readTime: "3 Min Read",
        imageSrc: "/images/gallery/lasso-anchoring.jpg",
        imageAlt: "Recovery specialist securing a wheel strap during roadside assistance",
      },
      {
        slug: "post-collision-procedure-insurance-towing",
        category: "ACCIDENT RECOVERY",
        categoryTone: "red",
        title: "Post-Collision Procedure: Managing Insurance, Towing, and",
        excerpt:
          "A clear guide to what happens after an accident, working with traffic police, and ensuring your vehicle is transported to an approved centre.",
        date: "19 February 2026",
        readTime: "6 Min Read",
        imageSrc: "/images/area-detail/greater-london-engineering.jpg",
        imageAlt: "Recovery unit and workshop inspection bay after collision recovery",
      },
      {
        slug: "electric-vehicle-ev-recovery-requirements",
        category: "ROADSIDE SAFETY",
        categoryTone: "dark",
        title: "Electric Vehicle (EV) Recovery: Unique Requirements for High-...",
        excerpt:
          "Why neutral towing is restricted on modern AWD EVs and how specialised four-wheel dolly systems protect regenerative drivetrain motors.",
        date: "11 February 2026",
        readTime: "4 Min Read",
        imageSrc: "/images/gallery/chassis-diagnostics.jpg",
        imageAlt: "Recovery fleet units staged outside a service facility",
      },
      {
        slug: "essential-winter-breakdown-kit-uk",
        category: "VEHICLE ADVICE",
        categoryTone: "dark",
        title: "Essential Winter Breakdown Kit: What Every UK Driver Needs in...",
        excerpt:
          "Critical tools, warm gear, high-vis accessories, and phone emergency chargers that keep motorists safe during sub-zero vehicle stranding.",
        date: "02 February 2026",
        readTime: "3 Min Read",
        imageSrc: "/images/area-detail/greater-london-hero.jpg",
        imageAlt: "Recovery truck operating near Westminster in London",
      },
    ],
  },
  safetyTips: {
    eyebrow: "PREVENTATIVE ADVICE",
    title: "Helpful Recovery & Roadside Safety Tips",
    subtitle:
      "Practical operational steps to protect yourself, your passengers, and your vehicle while awaiting specialist roadside assistance.",
    tips: [
      {
        id: "stay-safe",
        ruleLabel: "PROTOCOL RULE #01",
        title: "Stay Safe During a Breakdown",
        description:
          "Exit via passenger side onto verge or behind barrier. Never stand between vehicles or on the live carriageway. Keep high-vis vests ready and accessible.",
        icon: "triangle-alert",
        badgeTone: "rose",
      },
      {
        id: "prepare-arrival",
        ruleLabel: "PROTOCOL RULE #02",
        title: "Preparing for Recovery Arrival",
        description:
          "Locate vehicle keys and note if steering or gearbox is locked. Ensure hazard lights are on and wheels turned safely towards the roadside curb.",
        icon: "key-round",
        badgeTone: "dark",
      },
      {
        id: "location-details",
        ruleLabel: "PROTOCOL RULE #03",
        title: "Providing Exact Location Details",
        description:
          "Note motorway marker posts every 100m, use What3Words or postcode coordinates, and clearly specify your travel direction and nearest junction.",
        icon: "map-pin",
        badgeTone: "slate",
      },
      {
        id: "vehicle-assessment",
        ruleLabel: "PROTOCOL RULE #04",
        title: "Clear Vehicle Assessment",
        description:
          "Advise controllers of transmission type (automatic/AWD/EV), ride height modifications, or damaged suspension so the correct truck is dispatched.",
        icon: "clipboard-check",
        badgeTone: "red",
      },
    ],
  },
};

const defaultAuthor: BlogAuthorInfo = {
  name: "Wick Recovery Dispatch Desk",
  role: "24/7 Incident Response & Fleet Engineering",
};

function buildFallbackSections(article: BlogArticleItem): BlogArticleSection[] {
  return [
    {
      id: "overview",
      heading: "Operational Overview",
      paragraphs: [
        article.excerpt,
        "Every recovery dispatched by Wick Recovery follows UK carriageway safety standards, transparent fixed quoting, and damage-free loading protocols across Greater London and orbital motorways.",
      ],
      bullets: [
        "Confirm exact location via postcode, junction marker, or What3Words before crew arrival.",
        "Keep hazard lights active and passengers clear of live traffic lanes.",
        "Share drivetrain details (AWD, EV, lowered suspension, or locked steering) with dispatch.",
      ],
    },
    {
      id: "equipment-selection",
      heading: "Equipment & Loading Protocol",
      paragraphs: [
        "Selecting the right tilt-tray flatbed, low-approach beaver tail, or spec-lift prevents secondary gearbox, bumper, or underbody damage during extraction.",
      ],
      callout: {
        title: "Dispatcher Note",
        body: "For live-lane or high-speed motorway incidents, call 01375 531355 immediately so priority routing can be coordinated.",
        tone: "warning",
      },
    },
  ];
}

export function getHydratedBlogArticles(): BlogArticleItem[] {
  return blogPageData.latestInsights.articles.map((article) => ({
    ...article,
    subtitle:
      article.subtitle ??
      "Field-tested guidance from our Greater London and M25 recovery controllers.",
    author: article.author ?? defaultAuthor,
    keyTakeaways: article.keyTakeaways ?? [
      "Prioritize passenger safety behind barriers before negotiating vehicle recovery.",
      "Provide accurate drivetrain and steering-lock status for exact truck allocation.",
      "Verify fixed transit pricing and live ETA tracking prior to loading.",
    ],
    sections: article.sections ?? buildFallbackSections(article),
  }));
}

export function getBlogArticleBySlug(slug: string): BlogArticleItem | undefined {
  return getHydratedBlogArticles().find((item) => item.slug === slug);
}

export function getRelatedBlogArticles(
  article: BlogArticleItem,
  limit = 3
): BlogArticleItem[] {
  const all = getHydratedBlogArticles().filter(
    (item) => item.slug !== article.slug
  );

  if (article.relatedSlugs?.length) {
    const explicit = article.relatedSlugs
      .map((slug) => all.find((item) => item.slug === slug))
      .filter((item): item is BlogArticleItem => Boolean(item));
    if (explicit.length >= limit) return explicit.slice(0, limit);
    const remaining = all.filter(
      (item) => !explicit.some((e) => e.slug === item.slug)
    );
    return [...explicit, ...remaining].slice(0, limit);
  }

  return all.slice(0, limit);
}
