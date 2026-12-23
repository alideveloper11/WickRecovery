export type CoordinationIconName = "crosshair" | "truck" | "check-circle";

export interface CoordinationStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: CoordinationIconName;
}

export const coordinationSequenceData: CoordinationStepItem[] = [
  {
    id: "location-telemetry",
    stepNumber: "01",
    title: "Location Telemetry",
    description:
      "Motorist shares live coordinates, What3Words, or nearest motorway marker post with our 24/7 central incident control desk.",
    footerLabel: "AVERAGE INTAKE: UNDER 90 SECONDS",
    icon: "crosshair",
  },
  {
    id: "corridor-deployment",
    stepNumber: "02",
    title: "Corridor Deployment",
    description:
      "The closest standby tilt-tray flatbed is mobilized via optimal highway routing. Real-time ETA link dispatched to your mobile phone.",
    footerLabel: "DIRECT LIVE DRIVER TRACKING ENABLED",
    icon: "truck",
  },
  {
    id: "secure-destination-drop-off",
    stepNumber: "03",
    title: "Secure Destination Drop-off",
    description:
      "Direct vehicle transit to your residence, authorized main dealer, independent garage, or our secure regional storage facility.",
    footerLabel: "SIGN-OFF AND CONDITION HANDOVER REPORT",
    icon: "check-circle",
  },
];