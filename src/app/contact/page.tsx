import type { Metadata } from "next";
import ContactDispatchSection from "@/components/contact/ContactDispatchSection";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Contact Us | ${BRAND_NAME}`,
  description:
    "Speak directly with Wick Recovery's 24/7 incident coordination team or submit a rapid vehicle recovery enquiry across the UK.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactDispatchSection />
    </main>
  );
}