export interface ServiceHeroAction {
  text: string;
  href: string;
}

export interface ServiceHeroImage {
  src: string;
  alt: string;
}

export interface ServiceHeroData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  primaryButton: ServiceHeroAction;
  secondaryButton: ServiceHeroAction;
  image: ServiceHeroImage;
  highlights: string[];
  showcaseImage?: {
    src: string;
    alt: string;
  };
  showcaseTitle?: string;
  showcaseSubtitle?: string;
}

export type ServiceSpecIconName = "zap" | "shield-check" | "map-pin";

export interface ServiceSpecFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceSpecIconName;
}

export interface ServiceSpecificationData {
  eyebrow: string;
  title: string;
  description: string;
  features: ServiceSpecFeatureItem[];
  image: {
    src: string;
    alt: string;
  };
  imageBadge: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

export type RecoveryStepIconName = "phone" | "clipboard-list" | "arrow-left-right";

export interface RecoveryProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref?: string;
  icon: RecoveryStepIconName;
}

export interface HowRecoveryWorksData {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: RecoveryProcessStep[];
}


export interface ServiceFeaturedSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceGalleryCard {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceFieldGalleryData {
  eyebrow: string;
  title: string;
  subtitle: string;
  autoSlideIntervalMs?: number;
  featuredSlides: ServiceFeaturedSlide[];
  cards: ServiceGalleryCard[];
}


export type ServiceCommitmentIconName =
  | "clock"
  | "shield"
  | "users"
  | "credit-card";

export interface ServiceCommitmentItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceCommitmentIconName;
}

export interface RoadsideSafetyRule {
  id: string;
  lead: string;
  detail: string;
}

export interface WhyMotoristsRelyOnUsData {
  eyebrow: string;
  title: string;
  description: string;
  commitments: ServiceCommitmentItem[];
  safetyNotice: {
    eyebrow: string;
    title: string;
    rules: RoadsideSafetyRule[];
    ctaLabel: string;
    ctaHref: string;
  };
}



export interface ServiceOverviewColumn {
  id: string;
  headingLine1: string;
  headingLine2Prefix: string;
  headingHighlight: string;
  headingSuffix?: string;
  description: string;
}

export interface ServiceOverviewColumnsData {
  columns: ServiceOverviewColumn[];
}


export type CoverageHubStatusTone = "emerald" | "blue" | "amber";

export interface CoverageHubItem {
  id: string;
  name: string;
  status: string;
  tone: CoverageHubStatusTone;
  href?: string;
}

export interface AreaCoverageLookupData {
  eyebrow: string;
  title: string;
  subtitle: string;
  placeholder: string;
  buttonLabel: string;
  defaultStatusText: string;
  coveredStatusPrefix: string;
  hubs: CoverageHubItem[];
}

export interface ServiceDetailRecord {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: ServiceHeroData;
  specification: ServiceSpecificationData;
  process: HowRecoveryWorksData;
  gallery: ServiceFieldGalleryData;
  standards: WhyMotoristsRelyOnUsData;
  overview: ServiceOverviewColumnsData;
  coverage: AreaCoverageLookupData;
}