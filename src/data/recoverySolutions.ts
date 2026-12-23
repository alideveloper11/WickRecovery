export type SolutionIconName = "car-alert" | "wrench" | "truck";

export interface RecoverySolutionItem {
  id: string;
  title: string;
  description: string;
  icon: SolutionIconName;
}

export const recoverySolutionsData: RecoverySolutionItem[] = [
  {
    id: "vehicle-recovery",
    title: "Vehicle Recovery",
    description:
      "Rapid response for disabled cars, electric drivetrains, commercial vans, and high-performance vehicles stranded by mechanical failure or highway incidents.",
    icon: "car-alert",
  },
  {
    id: "roadside-assistance",
    title: "Roadside Assistance",
    description:
      "On-the-spot triage including 12V/48V high-output jumpstarts, tyre repairs, fuel drainage misfuelling resolution, and computerised error diagnostics.",
    icon: "wrench",
  },
  {
    id: "vehicle-transportation",
    title: "Vehicle Transportation",
    description:
      "Nationwide point-to-point vehicle movement, dealership swaps, auction collections, and enclosed transport for sports and vintage collectors.",
    icon: "truck",
  },
];