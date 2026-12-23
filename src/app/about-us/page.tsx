import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import { BRAND_NAME } from "@/lib/brand";
import RecoveryPartner from "@/components/about/RecoveryPartner";
import StandardsOfEngagementBanner from "@/components/about/StandardsOfEngagementBanner";
import ApproachAndValues from "@/components/about/ApproachAndValues";
import RecoveryProcess from "@/components/home/RecoveryProcess";
import WhyChooseWickRecovery from "@/components/about/WhyChooseWickRecovery";
import NeedHelpDispatchBanner from "@/components/about/NeedHelpDispatchBanner";
import FleetCapabilities from "@/components/about/FleetCapabilities";

export const metadata: Metadata = {
  title: `About Us | ${BRAND_NAME}`,
  description:
    "Discover Wick Recovery's disciplined approach to rapid vehicle extraction, specialized roadside assistance, and fleet transport across England and Wales.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <RecoveryPartner />
      <StandardsOfEngagementBanner />
      <ApproachAndValues />
      <RecoveryProcess />
      <WhyChooseWickRecovery />
      <NeedHelpDispatchBanner />
      <FleetCapabilities />
      <div id="about-partner" />
    </main>
  );
}