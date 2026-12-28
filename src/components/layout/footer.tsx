import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface AssistanceTimingItem {
  label: string;
  value: string;
}

export interface FooterProps {
  logoSrc?: string;
  logoAlt?: string;
  brandName?: string;
  brandSummary?: string;
  quickLinksLeft?: FooterLinkItem[];
  quickLinksRight?: FooterLinkItem[];
  timings?: AssistanceTimingItem[];
  dispatchPhone?: string;
  dispatchPhoneLabel?: string;
  dispatchEmail?: string;
  dispatchEmailLabel?: string;
  hubTitle?: string;
  hubAddress?: string;
  creditPrefix?: string;
  creditTeam?: string;
  creditHref?: string;
  copyrightText?: string;
}

const DEFAULT_FOOTER_DATA = {
  logoSrc: "/images/wick-recovery-logo.png",
  logoAlt: "Wick Recovery truck emblem",
  brandName: "WICK RECOVERY",
  brandSummary:
    "Emergency roadside breakdown response, light & heavy commercial vehicle recovery, and specialist technical logistics. 24/7 dedicated operational readiness.",
  quickLinksLeft: [
    { label: "Home", href: "/" },
    { label: "Areas", href: "/areas" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies FooterLinkItem[],
  quickLinksRight: [
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Blogs", href: "/blogs" },
  ] satisfies FooterLinkItem[],
  timings: [
    { label: "Emergency Dispatch:", value: "24 Hours / 7 Days" },
    { label: "Technical Workshop:", value: "09:00 AM - 06:00 PM\nMon - Fri" },
    { label: "Scheduled Transport:", value: "08:00 AM- 02:00 PM Sat" },
    { label: "Holiday Coverage:", value: "On-Call Rapid Unit" },
  ] satisfies AssistanceTimingItem[],
  dispatchPhone: "01375 531355",
  dispatchPhoneLabel: "Toll-Free Priority Line",
  dispatchEmail: "Wickrecovery247@gmail.com",
  dispatchEmailLabel: "Logistics & Inquiries",
  hubTitle: "Wick Central Recovery Hub",
  hubAddress: "01, Padnall Court, Romford RM6 5HR, United Kingdom",
  creditPrefix: "Powered by Team |",
  creditTeam: "4 X CODE",
  creditHref: "https://4xcode.com",
  copyrightText: "All rights reserved to Wick Recovery 2027.",
};

function SectionAccentHeading({ title }: { title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-base font-bold tracking-[-0.01em] text-foreground">
      <span
        aria-hidden="true"
        className="h-4 w-[3px] shrink-0 rounded-xs bg-primary"
      />
      <span>{title}</span>
    </h2>
  );
}

export default function Footer({
  logoSrc = DEFAULT_FOOTER_DATA.logoSrc,
  logoAlt = DEFAULT_FOOTER_DATA.logoAlt,
  brandName = DEFAULT_FOOTER_DATA.brandName,
  brandSummary = DEFAULT_FOOTER_DATA.brandSummary,
  quickLinksLeft = DEFAULT_FOOTER_DATA.quickLinksLeft,
  quickLinksRight = DEFAULT_FOOTER_DATA.quickLinksRight,
  timings = DEFAULT_FOOTER_DATA.timings,
  dispatchPhone = DEFAULT_FOOTER_DATA.dispatchPhone,
  dispatchPhoneLabel = DEFAULT_FOOTER_DATA.dispatchPhoneLabel,
  dispatchEmail = DEFAULT_FOOTER_DATA.dispatchEmail,
  dispatchEmailLabel = DEFAULT_FOOTER_DATA.dispatchEmailLabel,
  hubTitle = DEFAULT_FOOTER_DATA.hubTitle,
  hubAddress = DEFAULT_FOOTER_DATA.hubAddress,
  creditPrefix = DEFAULT_FOOTER_DATA.creditPrefix,
  creditTeam = DEFAULT_FOOTER_DATA.creditTeam,
  creditHref = DEFAULT_FOOTER_DATA.creditHref,
  copyrightText = DEFAULT_FOOTER_DATA.copyrightText,
}: FooterProps) {
  const telHref = `tel:${dispatchPhone.replace(/\s+/g, "")}`;

  return (
    <footer className="w-full bg-secondary text-foreground">
      <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-8 lg:px-10 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-sm">
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  fill
                  sizes="56px"
                  className="object-contain object-left"
                />
              </span>
              <span className="text-lg font-extrabold tracking-[0.04em] text-foreground uppercase">
                {brandName}
              </span>
            </Link>

            <p className="mt-4 max-w-[280px] text-xs leading-[1.7] text-foreground/65 sm:text-sm">
              {brandSummary}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 lg:pl-4">
            <SectionAccentHeading title="Quick Links" />

            <nav
              aria-label="Footer quick links"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm"
            >
              <ul className="space-y-2.5">
                {quickLinksLeft.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-foreground/65 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="space-y-2.5">
                {quickLinksRight.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-foreground/65 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Assistance Timings Column */}
          <div className="lg:col-span-3">
            <SectionAccentHeading title="Assistance Timings" />

            <dl className="mt-4 space-y-3 text-xs sm:text-[13px]">
              {timings.map((slot) => (
                <div
                  key={slot.label}
                  className="flex items-start justify-between gap-4"
                >
                  <dt className="shrink-0 font-semibold text-foreground/85">
                    {slot.label}
                  </dt>
                  <dd className="whitespace-pre-line text-right text-foreground/65">
                    {slot.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Incident Dispatch Column */}
          <div className="lg:col-span-3 lg:pl-4">
            <SectionAccentHeading title="Incident Dispatch" />

            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={telHref}
                  className="group flex items-start gap-3 transition-colors"
                >
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  <div>
                    <span className="block font-semibold text-foreground group-hover:text-primary">
                      {dispatchPhone}
                    </span>
                    <span className="block text-xs text-foreground/55">
                      {dispatchPhoneLabel}
                    </span>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${dispatchEmail}`}
                  className="group flex items-start gap-3 transition-colors"
                >
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  <div className="min-w-0">
                    <span className="block truncate font-semibold text-foreground group-hover:text-primary">
                      {dispatchEmail}
                    </span>
                    <span className="block text-xs text-foreground/55">
                      {dispatchEmailLabel}
                    </span>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                />
                <div>
                  <span className="block font-semibold text-foreground">
                    {hubTitle}
                  </span>
                  <span className="block text-xs text-foreground/60">
                    {hubAddress}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-foreground/60 sm:flex-row">
          <p>
            {creditPrefix}{" "}
            <a
              href={creditHref}
              target="_blank"
              rel="noreferrer"
              className="font-bold tracking-wide text-primary transition-colors hover:text-foreground"
            >
              {creditTeam}
            </a>
          </p>
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}