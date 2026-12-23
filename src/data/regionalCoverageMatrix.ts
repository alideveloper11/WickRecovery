export type LegendDotTone = "red" | "dark" | "muted";

export interface CoverageLegendItem {
  id: string;
  label: string;
  tone: LegendDotTone;
}

export const coverageLegendData: CoverageLegendItem[] = [
  {
    id: "active-rapid-corridor",
    label: "Active Rapid Corridor",
    tone: "red",
  },
  {
    id: "hub-station-base",
    label: "Hub Station / Base",
    tone: "dark",
  },
  {
    id: "secondary-arterial",
    label: "Secondary Arterial",
    tone: "muted",
  },
];