export type ApproachIconName = "briefcase" | "alert-triangle" | "message-square" | "smile";

export interface ApproachValueItem {
  id: string;
  title: string;
  description: string;
  footerLabel: string;
  href: string;
  icon: ApproachIconName;
}

export interface ApproachAndValuesData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: ApproachValueItem[];
}

export const approachAndValuesData: ApproachAndValuesData = {
  eyebrow: "STANDARDS OF ENGAGEMENT",
  heading: "Our Approach & Values",
  subtitle:
    "The rigorous operational guidelines governing every vehicle extraction, recovery transport, and customer interaction.",
  items: [
    {
      id: "professional-service",
      title: "Professional Service",
      description:
        "IVR-certified recovery technicians operating state-of-the-art DAF & Mercedes-Benz slide beds, heavy winches, and low-angle wheel lifts with immaculate precision.",
      footerLabel: "RIGOROUS FLEET AUDIT",
      href: "/services",
      icon: "briefcase",
    },
    {
      id: "careful-vehicle-handling",
      title: "Careful Vehicle Handling",
      description:
        "Every asset—from performance sports supercars to commercial work vans—is treated with non-marring lasso systems, zero bodywork contact, and zero-scrape loading.",
      footerLabel: "NON-ABRASIVE RIGGING",
      href: "/services",
      icon: "alert-triangle",
    },
    {
      id: "clear-communication",
      title: "Clear Communication",
      description:
        "Total pricing clarity upfront with zero hidden dispatch surcharges. Live mobile tracking updates and regular phone telemetry keep you informed until arrival.",
      footerLabel: "DIRECT TELEMETRY TRACKING",
      href: "/contact",
      icon: "message-square",
    },
    {
      id: "customer-focused-support",
      title: "Customer-Focused Support",
      description:
        "We prioritize physical safety first. Stranded drivers and families ride comfortably in air-conditioned recovery cabs, routed directly to their home or specialist garage.",
      footerLabel: "CLIMATE-CONTROLLED CAB",
      href: "/about-us",
      icon: "smile",
    },
  ],
};