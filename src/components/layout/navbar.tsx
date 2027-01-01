"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ChevronDown,
  Compass,
  Gauge,
  Route,
  LifeBuoy,
  MapPin,
  Menu,
  PhoneCall,
  ShieldAlert,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ServiceNavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

interface AreaNavItem {
  name: string;
  href: string;
}

type DropdownKey = "services" | "areas";

const serviceDropdownItems: ServiceNavItem[] = [
  {
    name: "Breakdown Recovery",
    href: "/services/breakdown-recovery",
    icon: Wrench,
  },
  {
    name: "Accident Recovery",
    href: "/services/accident-recovery",
    icon: ShieldAlert,
  },
  {
    name: "Emergency Recovery",
    href: "/services/emergency-recovery",
    icon: AlertTriangle,
  },
  {
    name: "Tow Truck Service",
    href: "/services/tow-truck-service",
    icon: Truck,
  },
  {
    name: "Road Recovery",
    href: "/services/road-recovery",
    icon: Compass,
  },
  {
    name: "Motorway Recovery",
    href: "/services/motorway-recovery",
    icon: Route,
  },
  {
    name: "Roadside Assistance",
    href: "/services/roadside-assistance",
    icon: Gauge,
  },
  {
    name: "Service and Repairs Center",
    href: "/services/service-and-repairs-center",
    icon: Wrench,
  },
  {
    name: "Rescue and Recovery",
    href: "/services/rescue-and-recovery",
    icon: LifeBuoy,
  },
];

const areaDropdownItems: AreaNavItem[] = [
  { name: "Recovery In Grays", href: "/areas/grays" },
  { name: "Recovery In Rainham", href: "/areas/rainham" },
  { name: "Recovery In Barking", href: "/areas/barking" },
  { name: "Recovery In Degenham", href: "/areas/degenham" },
  { name: "Recovery In Ilford", href: "/areas/ilford" },
  { name: "Recovery In Romford", href: "/areas/romford" },
  { name: "Recovery In Canary Wharf", href: "/areas/canary-wharf" },
  { name: "Recovery In Mile End", href: "/areas/mile-end" },
  { name: "Recovery In White Chapel", href: "/areas/white-chapel" },
  { name: "Recovery In Hedley Avenue", href: "/areas/east-london" },
  { name: "Recovery In Dartford", href: "/areas/dartford" },
  { name: "Recovery In Erith", href: "/areas/erith" },
  { name: "Recovery In Bexleyheath", href: "/areas/bexleyheath" },
  { name: "Recovery In Gravesend", href: "/areas/gravesend" },
  { name: "Recovery In Tilbury", href: "/areas/tilbury" },
  {
    name: "Recovery In Stanford-le-Hope",
    href: "/areas/stanford-le-hope",
  },
  {
    name: "Recovery In Canvey Island",
    href: "/areas/canvey-island",
  },
  {
    name: "Recovery In South Benfleet",
    href: "/areas/south-benfleet",
  },
  { name: "Recovery In Basildon", href: "/areas/basildon" },
  { name: "Recovery In Upminster", href: "/areas/upminster" },
  {
    name: "Recovery In Chadwell Heath",
    href: "/areas/chadwell-heath",
  },
  { name: "Recovery In Chigwell", href: "/areas/chigwell" },
  { name: "Recovery In Woodford", href: "/areas/woodford" },
  { name: "Recovery In Chingford", href: "/areas/chingford" },
  { name: "Recovery In Walthamstow", href: "/areas/walthamstow" },
  { name: "Recovery In Tottenham", href: "/areas/tottenham" },
  { name: "Recovery In Stratford", href: "/areas/stratford" },
  { name: "Recovery In Hackney", href: "/areas/hackney" },
  { name: "Recovery In Charlton", href: "/areas/charlton" },
  { name: "Recovery In Greenwich", href: "/areas/greenwich" },
  { name: "Recovery In Essex", href: "/areas/recovery-in-essex" },
];

const headerData = {
  links: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services", dropdown: "services" as DropdownKey },
    { name: "Areas", href: "/areas", dropdown: "areas" as DropdownKey },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about-us" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ],
  phoneHref: "tel:01375531355",
  phoneLabel: "Call Now",
};

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<DropdownKey, boolean>>({
    services: false,
    areas: false,
  });
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openDropdown = (key: DropdownKey) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(key);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    setActiveDropdown(null);
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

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

        {/* Desktop Navigation with Active Red Underline & Hover Popups */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {headerData.links.map((l) => {
            const isActive = isLinkActive(l.href);

            if (l.dropdown) {
              const dropdownKey = l.dropdown;
              const isOpen = activeDropdown === dropdownKey;

              return (
                <div
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => openDropdown(dropdownKey)}
                  onMouseLeave={scheduleCloseDropdown}
                  onFocus={() => openDropdown(dropdownKey)}
                  onBlur={scheduleCloseDropdown}
                >
                  <Link
                    href={l.href}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setActiveDropdown(null)}
                    className={`relative inline-flex items-center gap-1.5 py-2 text-[16px] font-medium transition-colors ${
                      isActive || isOpen
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    <span>{l.name}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-primary transition-transform duration-200 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>

                  {dropdownKey === "services" ? (
                    <div
                      role="menu"
                      aria-label="Recovery services"
                      className={`absolute top-full left-1/2 z-50 mt-2.5 w-[260px] -translate-x-1/2 overflow-hidden rounded-xl border border-slate-200/90 bg-white text-[#111827] shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-150 ${
                        isOpen
                          ? "pointer-events-auto visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1.5 opacity-0"
                      }`}
                    >
                      <div className="h-[300px] overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:thin]">
                        <div className="flex flex-col gap-0.5">
                          {serviceDropdownItems.map((item) => {
                            const Icon = item.icon;
                            const isItemActive = pathname === item.href;

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setActiveDropdown(null)}
                                className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors ${
                                  isItemActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-[#1F2937] hover:bg-[#F3F4F6] hover:text-primary"
                                }`}
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                    isItemActive
                                      ? "border-primary/30 bg-primary/10 text-primary"
                                      : "border-slate-200 bg-[#F8FAFC] text-[#475569] group-hover:border-primary/30 group-hover:text-primary"
                                  }`}
                                >
                                  <Icon size={14} aria-hidden="true" />
                                </span>
                                <span className="truncate">{item.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-1.5 text-[11px]">
                        <span className="text-[#64748B]">Our Services</span>
                        <Link
                          href="/services"
                          onClick={() => setActiveDropdown(null)}
                          className="font-semibold text-primary hover:underline"
                        >
                          View All Services →
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="menu"
                      aria-label="Recovery areas"
                      className={`absolute top-full left-1/2 z-50 mt-2.5 w-[264px] -translate-x-1/2 overflow-hidden rounded-xl border border-slate-200/90 bg-white text-[#111827] shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-150 ${
                        isOpen
                          ? "pointer-events-auto visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1.5 opacity-0"
                      }`}
                    >
                      <div className="max-h-[340px] overflow-y-auto overscroll-contain py-1.5 [scrollbar-width:thin]">
                        <div className="flex flex-col">
                          {areaDropdownItems.map((item) => {
                            const isItemActive = pathname === item.href;

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setActiveDropdown(null)}
                                className={`flex items-center gap-2 border-b border-slate-100 px-3.5 py-2 text-[13px] font-medium transition-colors last:border-0 ${
                                  isItemActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-primary"
                                }`}
                              >
                                <MapPin
                                  size={13}
                                  aria-hidden="true"
                                  className={`shrink-0 ${
                                    isItemActive ? "text-primary" : "text-slate-400"
                                  }`}
                                />
                                <span className="truncate">{item.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-1.5 text-[11px]">
                        <span className="text-[#64748B]">Coverage Areas</span>
                        <Link
                          href="/areas"
                          onClick={() => setActiveDropdown(null)}
                          className="font-semibold text-primary hover:underline"
                        >
                          View All Areas →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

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
            <span
              aria-hidden="true"
              className="call-now-dot pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 rounded-full bg-foreground shadow-[0_0_8px_#ffffff]"
            />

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
          <nav
            aria-label="Mobile navigation"
            className="absolute top-full left-0 z-20 flex h-[calc(100dvh-88px)] w-full flex-col gap-2 overflow-y-auto border-t border-border bg-secondary p-5 lg:hidden"
          >
            {headerData.links.map((l) => {
              const isActive = isLinkActive(l.href);

              if (l.dropdown) {
                const dropdownKey = l.dropdown;
                const isExpanded = mobileExpanded[dropdownKey];

                return (
                  <div
                    key={l.href}
                    className="rounded-md border-b border-transparent"
                  >
                    <div className="flex items-center justify-between px-4 py-3">
                      <Link
                        href={l.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`text-base font-medium ${
                          isActive
                            ? "text-foreground"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {l.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${l.name.toLowerCase()} submenu`}
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileExpanded((prev) => ({
                            ...prev,
                            [dropdownKey]: !prev[dropdownKey],
                          }))
                        }
                        className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-foreground"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mb-2 ml-3 flex max-h-[260px] flex-col gap-1 overflow-y-auto border-l border-border pl-3">
                        {dropdownKey === "services"
                          ? serviceDropdownItems.map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setIsMenuOpen(false)}
                                  className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                                >
                                  <Icon
                                    size={15}
                                    aria-hidden="true"
                                    className="text-primary"
                                  />
                                  <span>{item.name}</span>
                                </Link>
                              );
                            })
                          : areaDropdownItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                              >
                                <MapPin
                                  size={14}
                                  aria-hidden="true"
                                  className="text-primary"
                                />
                                <span>{item.name}</span>
                              </Link>
                            ))}
                      </div>
                    )}
                  </div>
                );
              }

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