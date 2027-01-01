import type { Metadata } from "next";
import AreasHero from "@/components/areas/AreasHero";
import { BRAND_NAME } from "@/lib/brand";
import CoverageAreas from "@/components/shared/CoverageAreas";
import CoordinationSequence from "@/components/areas/CoordinationSequence";
import RegionalCoverageMatrix from "@/components/areas/RegionalCoverageMatrix";
import RegionalServicesCapability from "@/components/areas/RegionalServicesCapability";
import AreaDispatchBanner from "@/components/areas/AreaDispatchBanner";
import CustomerReviews from "@/components/shared/CustomerReviews";
import FaqSection from "@/components/shared/FaqSection";
import AreasLocationSection from "@/components/areas/AreasLocationSection";
export const metadata: Metadata = {
  title: `Areas We Cover | ${BRAND_NAME}`,
  description:
    "24/7 vehicle recovery and rapid roadside dispatch across England, major motorway corridors, and metropolitan service hubs.",
};

export default function AreasPage() {
  return (
    <main>
        <AreasHero />
        <CoverageAreas />
        <div id="areas-list">
        <CoordinationSequence />
        </div>
        <RegionalCoverageMatrix />
        <RegionalServicesCapability />
        <AreasLocationSection />
        <AreaDispatchBanner />
        <CustomerReviews />
        <FaqSection/>
      
    </main>
  );
}