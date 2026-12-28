import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { BRAND_NAME } from "@/lib/brand";
import EmergencyCallWidget from "@/components/shared/EmergencyCallWidget";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND_NAME} | 24/7 Vehicle Recovery & Roadside Assistance`,
  description:
    "Professional vehicle recovery, flatbed transport, and 24/7 roadside assistance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} dark`}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <EmergencyCallWidget
          phoneDisplay="01375 531355"
          phoneHref="tel:01375 531355"
        />
      </body>
    </html>
  );
}