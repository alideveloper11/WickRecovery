import type { FaqItem } from "@/data/faqs";
import type { CustomerReviewItem } from "@/data/customerReviews";export type AreaHeroMetricIcon = "shield" | "clock" | "truck";

export interface AreaHeroAction {
  text: string;
  href: string;
}

export interface AreaHeroImage {
  src: string;
  alt: string;
}

export interface AreaHeroMetric {
  id: string;
  title: string;
  subtitle: string;
  icon: AreaHeroMetricIcon;
}

export interface AreaHeroData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryButton: AreaHeroAction;
  secondaryButton: AreaHeroAction;
  image: AreaHeroImage;
  metrics: AreaHeroMetric[];
  showcaseImage?: {
    src: string;
    alt: string;
  };
  showcaseTitle?: string;
  showcaseSubtitle?: string;
}

export type AreaCapabilityIconName =
  | "route"
  | "map-pin"
  | "building"
  | "receipt";

export interface AreaCapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: AreaCapabilityIconName;
}

export interface AreaEngineeringSolutionsData {
  eyebrow: string;
  title: string;
  description: string;
  capabilities: AreaCapabilityItem[];
  image: {
    src: string;
    alt: string;
  };
  imageCaption: {
    title: string;
    description: string;
  };
}

export type AreaSectorTabKey =
  | "all"
  | "central-inner"
  | "north"
  | "south"
  | "west"
  | "east"
  | "grays-central"
  | "west-thurrock"
  | "east-thurrock"
  | "corridors";

export interface AreaBoroughSectorItem {
  id: string;
  name: string;
  sector: string;
  tab: Exclude<AreaSectorTabKey, "all">;
  href?: string;
}

export interface AreaSectorTab {
  key: AreaSectorTabKey;
  label: string;
}

export interface AreaBoroughDirectoryData {
  eyebrow: string;
  title: string;
  subtitle: string;
  tabs: AreaSectorTab[];
  items: AreaBoroughSectorItem[];
}

export type AreaNetworkLegendTone = "red" | "slate" | "dot-red";

export interface AreaNetworkLegendItem {
  id: string;
  label: string;
  tone: AreaNetworkLegendTone;
}

export interface AreaNetworkNode {
  id: string;
  label: string;
  eta: string;
  xPercent: number;
  yPercent: number;
}

export interface AreaArterialNetworkData {
  eyebrow: string;
  title: string;
  subtitle: string;
  legend: AreaNetworkLegendItem[];
  image: {
    src: string;
    alt: string;
  };
  nodes?: AreaNetworkNode[];
}

export type AreaServiceCardIconName =
  | "truck"
  | "triangle-alert"
  | "siren"
  | "anchor"
  | "route"
  | "wrench";

export interface AreaServiceCardItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  icon: AreaServiceCardIconName;
}

export interface AreaServicesGridData {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  items: AreaServiceCardItem[];
}

export interface AreaProtocolStep {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface AreaRecoveryProtocolData {
  eyebrow: string;
  title: string;
  subtitle: string;
  stepIntervalMs?: number;
  steps: AreaProtocolStep[];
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

export interface AreaOperationSlide {
  id: string;
  label: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export interface AreaOperationsGalleryData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: AreaOperationSlide[];
}

export interface AreaLocationMapData {
  eyebrow?: string;
  heading?: string; // e.g. "Grays Map and Other Areas"
  mapEyebrow?: string;
  mapTitle?: string;
  mapSubtitle?: string;
  mapQuery?: string; // e.g. "Grays, UK"
  openMapsUrl?: string;
  otherEyebrow?: string;
  otherTitle?: string;
  otherSubtitle?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
}



export interface AreaFaqsData {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  items: FaqItem[];
}

export interface AreaReviewsData {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  ratingValue?: string;
  ratingCaption?: string;
  speedSeconds?: number;
  items: CustomerReviewItem[];
}
export interface AreaDetailRecord {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: AreaHeroData;
  engineering: AreaEngineeringSolutionsData;
  directory: AreaBoroughDirectoryData;
  network: AreaArterialNetworkData;
  services: AreaServicesGridData;
  protocol: AreaRecoveryProtocolData;
  overview: ServiceOverviewColumnsData;
  operationsGallery: AreaOperationsGalleryData;
  locationMap?: AreaLocationMapData;
  faqs?: AreaFaqsData;
  reviews?: AreaReviewsData;
}