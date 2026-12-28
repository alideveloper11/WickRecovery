import type { Metadata } from "next";
import BlogHero from "@/components/blogs/BlogHero";
import LatestInsightsSection from "@/components/blogs/LatestInsightsSection";
import { blogPageData } from "@/data/blogData";
import NeedHelpDispatchBanner from "@/components/about/NeedHelpDispatchBanner";
import RoadsideSafetyTips from "@/components/blogs/RoadsideSafetyTips";


export const metadata: Metadata = {
  title: blogPageData.metaTitle,
  description: blogPageData.metaDescription,
};

export default function BlogPage() {
  return (
    <main>
      <BlogHero data={blogPageData.hero} />
      <LatestInsightsSection data={blogPageData.latestInsights} />
      <NeedHelpDispatchBanner />
      <RoadsideSafetyTips data={blogPageData.safetyTips} />
    
    </main>
  );
}