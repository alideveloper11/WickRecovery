export type ServiceStepIconName = "phone" | "clipboard" | "shield";

export interface ServiceRecoveryStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: ServiceStepIconName;
}

export const serviceRecoveryStepsData: ServiceRecoveryStepItem[] = [
  {
    id: "contact-wick-recovery",
    stepNumber: "01",
    title: "Contact Wick Recovery",
    description:
      "Call our 24/7 priority desk or send an instant location pin via WhatsApp or online dispatch. Provide basic details about your vehicle condition and exact GPS coordinates.",
    footerLabel: "STEP 01 • IMMEDIATE CALL INTAKE",
    icon: "phone",
  },
  {
    id: "assessment-coordination",
    stepNumber: "02",
    title: "Assessment & Coordination",
    description:
      "Our control room determines the precise recovery unit required (e.g., standard slide-bed, heavy wrecker, or soft-strap low-profile rig) and assigns the closest patrol driver with live ETA telemetry.",
    footerLabel: "STEP 02 • TELEMETRY ROUTING",
    icon: "clipboard",
  },
  {
    id: "secure-dispatch-transport",
    stepNumber: "03",
    title: "Secure Dispatch & Transport",
    description:
      "Our operator secures the vehicle with 4-point wheel lasso straps, ensures all passengers are safely seated in the recovery cabin, and safely transports everyone to your chosen destination or repair facility.",
    footerLabel: "STEP 03 • SAFE DELIVERY",
    icon: "shield",
  },
];