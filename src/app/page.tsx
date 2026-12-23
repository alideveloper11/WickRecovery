import HeroSection from "@/components/home/HeroSection";
import ServiceHighlights from "@/components/home/ServiceHighlights";
import RecoveryServices from "@/components/home/RecoveryServices"
import HowItWorks from "@/components/home/HowItWorks";
import RecoveryExcellence from "@/components/home/RecoveryExcellence";
import CustomerReviews from "@/components/shared/CustomerReviews";
import EmergencyCtaBanner from "@/components/home/EmergencyCtaBanner";
import CoverageAreas from "@/components/shared/CoverageAreas";
import RecoveryProcess from "@/components/home/RecoveryProcess";
import RecoveryGallery from "@/components/home/RecoveryGallery";
import FaqSection from "@/components/shared/FaqSection";
import ImmediateRecoveryBanner from "@/components/home/ImmediateRecoveryBanner";
import RecoveryCoverageBanner from "@/components/home/RecoveryCoverageBanner";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServiceHighlights />
      <RecoveryServices />
      <RecoveryCoverageBanner/>
      <HowItWorks />
      <RecoveryExcellence />
      <CustomerReviews />
      <EmergencyCtaBanner />
      <CoverageAreas />
      <RecoveryProcess />
      <RecoveryGallery />
      <FaqSection/>
      <ImmediateRecoveryBanner />
    </main>
  );
}