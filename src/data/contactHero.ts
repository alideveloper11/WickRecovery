export type ContactInfoIconName = "phone" | "mail" | "map-pin" | "clock";

export interface ContactInfoCard {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: ContactInfoIconName;
  href?: string;
}

export interface ContactDispatchData {
  badgeText: string;
  heading: string;
  subtitle: string;
  infoCards: ContactInfoCard[];
  form: {
    title: string;
    subtitle: string;
    queueBadge: string;
    submitLabel: string;
    services: string[];
  };
}

export const contactDispatchData: ContactDispatchData = {
  badgeText: "NATIONWIDE RAPID DEPLOY",
  heading: "Contact Wick Recovery",
  subtitle:
    "Speak directly with our 24/7 incident coordination team or submit your recovery request below for immediate deployment across the UK road and motorway network.",
  infoCards: [
    {
      id: "emergency-hotline",
      label: "EMERGENCY HOTLINE",
      value: "01375 531355",
      subtext: "Toll-Free Priority Line • Instant Answer",
      icon: "phone",
      href: "tel:01375 531355",
    },
    {
      id: "dispatch-desk",
      label: "DISPATCH DESK",
      value: "Wickrecovery247@gmail.com",
      subtext: "Direct Telemetry Coordination",
      icon: "mail",
      href: "mailto:Wickrecovery247@gmail.com",
    },
    {
      id: "central-base",
      label: "CENTRAL BASE",
      value: "Wick Central Recovery Hub",
      subtext: "01, Padnall Court, Romford RM6 5HR, United Kingdom",
      icon: "map-pin",
    },
    {
      id: "average-urban-eta",
      label: "AVERAGE URBAN ETA",
      value: "Sub-35 Minutes",
      subtext: "100% Zero-Damage Protocol",
      icon: "clock",
    },
  ],
  form: {
    title: "Rapid Incident & Service Enquiry",
    subtitle: "Instant automated dispatch triage • 24/7 Live Operator Review",
    queueBadge: "Priority Queue",
    submitLabel: "Send Enquiry",
    services: [
      "Breakdown Recovery",
      "Accident Recovery",
      "Emergency Recovery",
      "Tow Truck Service",
      "Road Recovery",
      "Motorway Recovery",
      "Roadside Assistance",
      "Service and Repairs Center",
      "Rescue and Recovery",
    ],
  },
};