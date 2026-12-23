import type { Metadata } from "next";
import ReviewsHero from "@/components/reviews/ReviewsHero";
import { BRAND_NAME } from "@/lib/brand";
import VerifiedServicePerformance from "@/components/reviews/VerifiedServicePerformance";
import NeedHelpDispatchBanner from "@/components/about/NeedHelpDispatchBanner";
import VerifiedMotoristLogs from "@/components/reviews/VerifiedMotoristLogs";
export const metadata: Metadata = {
  title: `Customer Reviews | ${BRAND_NAME}`,
  description:
    "Read verified reviews and roadside feedback from motorists, commercial fleet operators, and prestige vehicle owners across the UK.",
};

export default function ReviewsPage() {
  return (
    <main>
        <ReviewsHero />
        <VerifiedServicePerformance />
        <NeedHelpDispatchBanner />
        <VerifiedMotoristLogs />
      {/* Next sections for verified reviews grid / breakdown */}
      <div id="reviews-list" />
    </main>
  );
}