export type ProcessIconName = "phone" | "clipboard" | "navigation";

export interface RecoveryProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: ProcessIconName;
}

export const recoveryProcessData: RecoveryProcessStep[] = [
  {
    id: "contact-us",
    stepNumber: "01",
    title: "Contact Us",
    description:
      "Connect via phone or digital intake. Provide your exact situation and share your location coordinates via What3Words, live GPS, or motorway marker post.",
    footerLabel: "AVG CALL ANSWER: <15 SEC",
    icon: "phone",
  },
  {
    id: "discuss-requirements",
    stepNumber: "02",
    title: "Discuss Your Requirements",
    description:
      "Confirm your vehicle registration, transmission details (AWD, EV, manual), and physical condition so our dispatcher allocates the precise spec-lift or slide-bed.",
    footerLabel: "TAILORED TRUCK ALLOCATION",
    icon: "clipboard",
  },
  {
    id: "arrange-recovery",
    stepNumber: "03",
    title: "Arrange Recovery",
    description:
      "Receive live SMS telemetry tracking our recovery unit en route. Secure loading takes place with immediate transit to your preferred destination garage or home.",
    footerLabel: "DESTINATION CONFIRMED",
    icon: "navigation",
  },
];