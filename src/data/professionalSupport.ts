export type SupportFeatureIconName =
  | "layers"
  | "compass"
  | "truck"
  | "radio";

export interface ProfessionalSupportFeature {
  id: string;
  title: string;
  description: string;
  icon: SupportFeatureIconName;
}

export const professionalSupportData: ProfessionalSupportFeature[] = [
  {
    id: "range-of-recovery-services",
    title: "A Range of Recovery Services",
    description:
      "From simple roadside jump starts to complex motorway rollovers, our modular fleet caters to every automotive scale.",
    icon: "layers",
  },
  {
    id: "assistance-for-every-situation",
    title: "Assistance for Every Situation",
    description:
      "Expertise spanning narrow underground garages, motorway shoulders, rural single-tracks, and difficult weather incidents.",
    icon: "compass",
  },
  {
    id: "vehicle-transportation-support",
    title: "Vehicle Transportation Support",
    description:
      "Scheduled cross-country vehicle freight, auction relocations, and private transport with complete goods-in-transit cover.",
    icon: "truck",
  },
  {
    id: "clear-communication-tracking",
    title: "Clear Communication & Tracking",
    description:
      "Transparent upfront quote, direct driver contact, and GPS progress updates so you are never left guessing in the cold.",
    icon: "radio",
  },
];