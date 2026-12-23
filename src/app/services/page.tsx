import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import RecoverySolutions from "@/components/services/RecoverySolutions";
import CompleteRecoveryPortfolio from "@/components/services/CompleteRecoveryPortfolio";
import ServiceRecoverySteps from "@/components/services/ServiceRecoverySteps";
import ProfessionalSupport from "@/components/services/ProfessionalSupport";
import QuickNavigation from "@/components/shared/QuickNavigation";
import ImmediateRecoveryBanner from "@/components/home/ImmediateRecoveryBanner";
import { BRAND_NAME } from "@/lib/brand";
import CoverageAreas from "@/components/shared/CoverageAreas";
import CustomerReviews from "@/components/shared/CustomerReviews";
import FaqSection from "@/components/shared/FaqSection";
import EngineeredReliabilityBanner from "@/components/services/EngineeredReliabilityBanner";
import TowingRecoveryBanner from "@/components/services/TowingRecoveryBanner";

export const metadata: Metadata = {
  title: `Services | ${BRAND_NAME}`,
  description:
    "24/7 emergency breakdown recovery, motorway assistance, tilt-and-slide flatbeds, and insured vehicle transport.",
};

export default function ServicesPage() {
  return (
    <main>
        <ServicesHero />
        <RecoverySolutions />
        <CompleteRecoveryPortfolio />
        <ServiceRecoverySteps />
        <ProfessionalSupport />
        <QuickNavigation />
        <ImmediateRecoveryBanner />
        <CoverageAreas />
        <EngineeredReliabilityBanner />
        <CustomerReviews />
        <TowingRecoveryBanner />
        <FaqSection/>
        <div id="services-list" />
    </main>
  );
}