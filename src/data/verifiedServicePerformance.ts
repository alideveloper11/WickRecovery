export interface StarDistributionRow {
  stars: 5 | 4 | 3 | 2 | 1;
  percentage: number;
}

export interface CategoryMetricRow {
  id: string;
  label: string;
  score: number;
  maxScore: number;
}

export interface VerifiedServicePerformanceData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  aggregate: {
    label: string;
    badge: string;
    score: string;
    scale: string;
    starCount: number;
    summaryTitle: string;
    summaryDescription: string;
    leftFooter: string;
    rightFooter: string;
  };
  distribution: {
    label: string;
    totalLabel: string;
    rows: StarDistributionRow[];
    notice: string;
  };
  metrics: {
    label: string;
    periodLabel: string;
    rows: CategoryMetricRow[];
    footerLabel: string;
    statusLabel: string;
  };
}

export const verifiedServicePerformanceData: VerifiedServicePerformanceData = {
  eyebrow: "AUDITED PERFORMANCE REGISTRY",
  heading: "Verified Service Performance",
  subtitle:
    "Transparent feedback aggregated across roadside recovery, accident transport, and specialist logistics operations throughout England and Wales.",
  aggregate: {
    label: "AGGREGATE SCORE",
    badge: "100% RECOMMENDATION",
    score: "5.0",
    scale: "/ 5.0",
    starCount: 5,
    summaryTitle: "Based on 480+ Verified Motorist Roadside Callouts",
    summaryDescription:
      "Validated via Automated Telemetry & Independent Customer Satisfaction Audits.",
    leftFooter: "Google Reviews Verified",
    rightFooter: "Direct Dispatch Sync",
  },
  distribution: {
    label: "STAR DISTRIBUTION",
    totalLabel: "482 Total Logs",
    rows: [
      { stars: 5, percentage: 98 },
      { stars: 4, percentage: 2 },
      { stars: 3, percentage: 0 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    notice: "Zero sub-3 star reports recorded in trailing 24 rolling months.",
  },
  metrics: {
    label: "CATEGORY METRICS",
    periodLabel: "Q1 OPERATIONAL AUDIT",
    rows: [
      {
        id: "response-punctuality",
        label: "Rapid Response & Punctuality",
        score: 5.0,
        maxScore: 5.0,
      },
      {
        id: "vehicle-care",
        label: "Vehicle Care & Zero-Damage Rigging",
        score: 5.0,
        maxScore: 5.0,
      },
      {
        id: "dispatch-communication",
        label: "Dispatch & Controller Communication",
        score: 5.0,
        maxScore: 5.0,
      },
      {
        id: "pricing-transparency",
        label: "Pricing Transparency (No Surcharges)",
        score: 5.0,
        maxScore: 5.0,
      },
    ],
    footerLabel: "Direct Feedback Audited",
    statusLabel: "PASS",
  },
};