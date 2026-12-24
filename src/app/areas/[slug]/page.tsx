import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaDetailHero from "@/components/area-detail/AreaDetailHero";
import AreaEngineeringSolutions from "@/components/area-detail/AreaEngineeringSolutions";
import type { AreaDetailRecord } from "@/data/areaDetailData";
import { greaterLondonArea } from "@/data/areas/greater-london";
import AreaBoroughDirectory from "@/components/area-detail/AreaBoroughDirectory";
import AreaArterialNetwork from "@/components/area-detail/AreaArterialNetwork";
import AreaServicesGrid from "@/components/area-detail/AreaServicesGrid";
import ImmediateRecoveryBanner from "@/components/home/ImmediateRecoveryBanner";
import AreaRecoveryProtocol from "@/components/area-detail/AreaRecoveryProtocol";
import ServiceOverviewColumns from "@/components/service-detail/ServiceOverviewColumns";
import CustomerReviews from "@/components/shared/CustomerReviews";
import FaqSection from "@/components/shared/FaqSection";
import AreaOperationsGallery from "@/components/area-detail/AreaOperationsGallery";

const allAreas: AreaDetailRecord[] = [greaterLondonArea];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = allAreas.find((item) => item.slug === slug);

  if (!area) {
    return {
      title: "Area Not Found | Wick Recovery",
      description: "The requested coverage area could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: area.metaTitle,
    description: area.metaDescription,
  };
}

async function AreaDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const area = allAreas.find((item) => item.slug === slug);

  if (!area) {
    notFound();
  }

  return (
    <main>
      <AreaDetailHero data={area.hero} />
      <AreaEngineeringSolutions data={area.engineering} />
      <AreaBoroughDirectory data={area.directory} />
      <AreaArterialNetwork data={area.network} />
      <AreaServicesGrid data={area.services} />
      <ImmediateRecoveryBanner />
      <AreaRecoveryProtocol data={area.protocol} />
      <ServiceOverviewColumns data={area.overview} />
      <AreaOperationsGallery data={area.operationsGallery} />
      <CustomerReviews />
      <FaqSection />
    </main>
  );
}

export default function AreaDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#070709]" aria-busy="true" />
      }
    >
      <AreaDetailContent params={params} />
    </Suspense>
  );
}