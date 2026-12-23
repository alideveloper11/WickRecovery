"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { PhoneCall, Menu, X } from "lucide-react";
import { useState } from "react";

const headerData = {
  links: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Areas", href: "/areas" },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about-us" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ],
  phoneHref: "tel:+440000000000",
  phoneLabel: "Call Now",
};

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="fixed top-0 left-0 z-50 w-full border-b border-border bg-secondary/95 px-6 py-3 backdrop-blur lg:px-10">
      <header className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between">
        {/* Larger Logo */}
        <Link href="/" className="relative z-10 shrink-0">
          <Image
            src="/images/wick-recovery-logo.png"
            alt="WickRecovery logo"
            width={168}
            height={72}
            priority
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Desktop Navigation with Active Red Underline */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
          {headerData.links.map((l) => {
            const isActive = isLinkActive(l.href);

            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative py-2 text-[16px] font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {l.name}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-primary transition-transform duration-200 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call Now Button with Clockwise Orbiting White Dot */}
        <div className="relative z-10 hidden lg:block">
          <Link
            href={headerData.phoneHref}
            aria-label="Call WickRecovery"
            className="call-now-orbit group relative inline-flex h-[46px] min-w-[148px] items-center justify-center rounded-[8px] p-[1.5px] text-[15px] font-semibold text-foreground"
          >
            {/* Clockwise orbiting white dot along the border perimeter */}
            <span
              aria-hidden="true"
              className="call-now-dot pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 rounded-full bg-foreground shadow-[0_0_8px_#ffffff]"
            />

            {/* Button face */}
            <span className="relative z-10 flex h-full w-full items-center justify-center gap-2 rounded-[7px] bg-primary px-5 transition-colors group-hover:bg-primary-hover">
              <PhoneCall size={16} />
              <span>{headerData.phoneLabel}</span>
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative z-10 text-foreground lg:hidden"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="absolute top-full left-0 z-20 flex h-[calc(100dvh-88px)] w-full flex-col gap-2 overflow-y-auto border-t border-border bg-secondary p-5 lg:hidden">
            {headerData.links.map((l) => {
              const isActive = isLinkActive(l.href);

              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between rounded-md border-b px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted hover:bg-surface hover:text-foreground"
                  }`}
                >
                  <span>{l.name}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}

            <Link
              href={headerData.phoneHref}
              aria-label="Call WickRecovery"
              onClick={() => setIsMenuOpen(false)}
              className="call-now-orbit relative mt-3 flex h-[48px] w-full items-center justify-center rounded-[8px] p-[1.5px] text-base font-semibold text-foreground"
            >
                <span
                    aria-hidden="true"
                    className="call-now-dot pointer-events-none absolute top-0 left-0 z-20 h-1 w-1 rounded-full bg-foreground shadow-[0_0_4px_#ffffff]"
                />
              <span className="relative z-10 flex h-full w-full items-center justify-center gap-2 rounded-[7px] bg-primary">
                <PhoneCall size={17} />
                <span>{headerData.phoneLabel}</span>
              </span>
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}