export interface HowItWorksStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  badgeText: string;
}

export const howItWorksData: HowItWorksStep[] = [
  {
    id: "request-assistance",
    stepNumber: "01",
    title: "Request Assistance",
    description:
      "Share your vehicle location, registration, issue, and destination via direct phone call or quick dispatch portal.",
    badgeText: "DISPATCH ESTIMATE: < 3 MINS",
  },
  {
    id: "specialist-arrival",
    stepNumber: "02",
    title: "Specialist Arrival",
    description:
      "Our certified technician arrives equipped with heavy-duty tilt-trays, low-angle ramps, and soft alloy-protection harnesses.",
    badgeText: "REAL-TIME GPS TRACKING",
  },
  {
    id: "direct-delivery",
    stepNumber: "03",
    title: "Direct Delivery",
    description:
      "Smooth hydraulic flatbed loading and fully insured carriage directly to your chosen garage, repair center, or home address.",
    badgeText: "DAMAGE-FREE TRANSIT",
  },
];