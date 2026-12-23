import type { Metadata } from "next";
import GalleryHero from "@/components/gallery/GalleryHero";
import { BRAND_NAME } from "@/lib/brand";
import RecoveryGalleryGrid from "@/components/gallery/RecoveryGalleryGrid";
import NeedHelpDispatchBanner from "@/components/about/NeedHelpDispatchBanner";
import FeaturedRecoveryMoments from "@/components/gallery/FeaturedRecoveryMoments";
export const metadata: Metadata = {
  title: `Recovery Gallery | ${BRAND_NAME}`,
  description:
    "Explore Wick Recovery's heavy-duty recovery units, tilt-and-slide flatbeds, and live roadside extraction operations across the UK.",
};

export default function GalleryPage() {
  return (
    <main>
        <GalleryHero />
        <RecoveryGalleryGrid />
        <NeedHelpDispatchBanner />
        <FeaturedRecoveryMoments />
      {/* Next section anchor: Filterable Gallery Grid & Lightbox */}
      <div id="gallery-grid" />
    </main>
  );
}