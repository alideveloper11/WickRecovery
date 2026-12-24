import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailHero from "@/components/service-detail/ServiceDetailHero";
import type { ServiceDetailRecord } from "@/data/serviceDetailData";
import ServiceSpecification from "@/components/service-detail/ServiceSpecification";
import HowRecoveryWorks from "@/components/service-detail/HowRecoveryWorks";
import ServiceFieldGallery from "@/components/service-detail/ServiceFieldGallery";
import WhyMotoristsRelyOnUs from "@/components/service-detail/WhyMotoristsRelyOnUs";
import ServiceOverviewColumns from "@/components/service-detail/ServiceOverviewColumns";
import AreaCoverageLookup from "@/components/service-detail/AreaCoverageLookup";
import ImmediateRecoveryBanner from "@/components/home/ImmediateRecoveryBanner";
import CustomerReviews from "@/components/shared/CustomerReviews";
import FaqSection from "@/components/shared/FaqSection";
import { breakdownRecoveryService } from "@/data/services/breakdown-recovery";

const allServices: ServiceDetailRecord[] = [breakdownRecoveryService];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = allServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Wick Recovery",
      description: "The requested recovery service could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

async function ServiceDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const service = allServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <ServiceDetailHero data={service.hero} />
      <ServiceSpecification data={service.specification} />
      <HowRecoveryWorks data={service.process} />
      <ServiceFieldGallery data={service.gallery} />
      <WhyMotoristsRelyOnUs data={service.standards} />
      <ServiceOverviewColumns data={service.overview} />
      <AreaCoverageLookup data={service.coverage} />
      <ImmediateRecoveryBanner />
      <CustomerReviews />
      <FaqSection />
    </main>
  );
}

export default function ServiceDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#070709]" aria-busy="true" />
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}