export interface NeedHelpDispatchData {
  badgeText: string;
  headingStart: string;
  headingHighlight: string;
  headingEnd: string;
  subtitle: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const needHelpDispatchData: NeedHelpDispatchData = {
  badgeText: "ACTIVE INCIDENT DESK ON CALL",
  headingStart: "Need Help with",
  headingHighlight: "Vehicle Recovery?",
  headingEnd: "",
  subtitle:
    "Speak directly to our incident controllers now for an immediate recovery assessment, transparent fixed quotation, and rapid vehicle dispatch.",
  primaryLabel: "Call for Recovery",
  primaryHref: "tel:01375 531355",
  secondaryLabel: "Explore Our Services",
  secondaryHref: "/services",
};