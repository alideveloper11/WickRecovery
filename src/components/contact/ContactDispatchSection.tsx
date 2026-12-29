"use client";

import { useState, type FormEvent } from "react";
import {
  CarFront,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  User,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  contactDispatchData,
  type ContactDispatchData,
  type ContactInfoIconName,
} from "@/data/contactHero";


const iconMap: Record<ContactInfoIconName, LucideIcon> = {
  phone: Phone,
  mail: Mail,
  "map-pin": MapPin,
  clock: Clock,
};

export interface ContactDispatchSectionProps {
  data?: ContactDispatchData;
  websiteSlug?: string;
}

export default function ContactDispatchSection({
  data = contactDispatchData
}: ContactDispatchSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim().slice(0, 20);
    const vrm = String(formData.get("vehicleReg") ?? "")
      .toUpperCase()
      .replace(/\s+/g, "")
      .slice(0, 7);
    const pickupPostcode = String(formData.get("pickupPostcode") ?? "")
      .trim()
      .slice(0, 100);
    const dropoffPostcode = String(formData.get("dropoffPostcode") ?? "")
      .trim()
      .slice(0, 100);
    const serviceType = String(formData.get("service") ?? "").trim();

    const payload = {
      vrm,
      name,
      email,
      phone,
      postcode: pickupPostcode,
      pickup_postcode: pickupPostcode,
      dropoff_postcode: dropoffPostcode,
      service_type: serviceType,
      issue: `Service: ${serviceType} | Pick-Up: ${pickupPostcode} | Drop-Off: ${dropoffPostcode}`,
    };

    setSubmitting(true);

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json().catch(() => null);

      if (!response.ok) {
        const validationErrors =
          responseData?.errors && typeof responseData.errors === "object"
            ? Object.values(responseData.errors).flat().join(" ")
            : null;
        setErrorMessage(
          validationErrors ||
            responseData?.message ||
            "Could not submit your quote request. Please check your details and try again."
        );
        return;
      }

      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("Quote API submission error:", error);
      setErrorMessage(
        "Network error while submitting your request. Please try again or call 01375 531355."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="contact-dispatch-heading"
      className="mt-20 w-full bg-white px-4 py-10 sm:px-6 lg:px-10 lg:py-14"
    >
      {/* Rounded Dark Container with Subtle Red Bottom-Left Glow */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-[#0B0C0F] px-6 py-12 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:px-10 lg:px-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-[110px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & 2x2 Info Cards */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90 sm:text-[11px]">
              <MapPin
                aria-hidden="true"
                className="h-3.5 w-3.5 text-primary"
                strokeWidth={2.2}
              />
              <span>{data.badgeText}</span>
            </div>

            <h1
              id="contact-dispatch-heading"
              className="mt-5 text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
            >
              {data.heading}
            </h1>

            <p className="mt-4 max-w-[520px] text-sm leading-[1.7] text-white/70 sm:text-base">
              {data.subtitle}
            </p>

            {/* 2x2 Info Card Grid */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.infoCards.map((card) => {
                const Icon = iconMap[card.icon];
                const content = (
                  <>
                    <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.09em] text-white/60">
                      <Icon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-primary"
                        strokeWidth={2.2}
                      />
                      <span>{card.label}</span>
                    </div>

                    <p className="mt-3 break-words text-sm font-extrabold leading-snug text-white sm:text-[15px]">
                      {card.value}
                    </p>

                    <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                      {card.subtext}
                    </p>
                  </>
                );

                return card.href ? (
                  <a
                    key={card.id}
                    href={card.href}
                    className="block rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-200 hover:border-primary/45 hover:bg-white/[0.06]"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={card.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: White Enquiry Form Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border-t-4 border-t-primary bg-white p-6 text-[#111827] shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:p-8">
              {/* Form Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#111827] sm:text-2xl">
                    {data.form.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#64748B] sm:text-[13px]">
                    {data.form.subtitle}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[11px] font-bold text-[#1E293B]">
                  <Zap
                    aria-hidden="true"
                    className="h-3 w-3 text-primary"
                    fill="currentColor"
                  />
                  <span>{data.form.queueBadge}</span>
                </span>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                  <h3 className="mt-3 text-base font-bold text-[#111827]">
                    Enquiry Received
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475467]">
                    Our 24/7 dispatch desk is reviewing your details and will
                    contact you shortly. For immediate roadside danger, call{" "}
                    <a
                      href="tel:01375531355"
                      className="font-bold text-primary underline"
                    >
                      01375 531355
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage(null);
                    }}
                    className="mt-4 cursor-pointer text-xs font-bold uppercase tracking-[0.08em] text-[#111827] underline hover:text-primary"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 sm:text-sm"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                      >
                        Full Name <span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <User
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                        />
                        <input
                          id="full-name"
                          name="fullName"
                          type="text"
                          required
                          maxLength={255}
                          placeholder="Johnathan Smith"
                          className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                      >
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                        />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          maxLength={255}
                          placeholder="j.smith@company.co.uk"
                          className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Phone & Yellow Vehicle Reg. */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                      >
                        Phone Number <span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <Smartphone
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                        />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          maxLength={20}
                          placeholder="+44 1234567890"
                          className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vehicle-reg"
                        className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                      >
                        Vehicle Reg. Number{" "}
                        <span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <CarFront
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#854D0E]"
                        />
                        <input
                          id="vehicle-reg"
                          name="vehicleReg"
                          type="text"
                          required
                          maxLength={7}
                          onInput={(e) => {
                            const input = e.currentTarget;
                            input.value = input.value
                              .toUpperCase()
                              .replace(/\s+/g, "");
                          }}
                          placeholder="ABC123"
                          className="h-11 w-full rounded-lg border border-[#FACC15] bg-[#FDE047] pr-3.5 pl-10 text-sm font-bold uppercase tracking-[0.06em] text-[#111827] placeholder:text-[#713F12]/70 focus:border-[#CA8A04] focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pick-Up Postcode */}
                  <div>
                    <label
                      htmlFor="pickup-postcode"
                      className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                    >
                      Pick-Up Postcode <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      />
                      <input
                        id="pickup-postcode"
                        name="pickupPostcode"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Pick up - SW1A 1AA or M25 Junction 16"
                        className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>

                  {/* Drop-Off Postcode */}
                  <div>
                    <label
                      htmlFor="dropoff-postcode"
                      className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                    >
                      Drop-Off Postcode <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      />
                      <input
                        id="dropoff-postcode"
                        name="dropoffPostcode"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Drop off - SW1A 1AA or M25 Junction 16"
                        className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>

                  {/* Select the Service */}
                  <div>
                    <label
                      htmlFor="service-select"
                      className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1E293B]"
                    >
                      Select the Service <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="service-select"
                        name="service"
                        required
                        defaultValue={data.form.services[0]}
                        className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white pr-10 pl-3.5 text-sm text-[#111827] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                      >
                        {data.form.services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 h-12 w-full cursor-pointer rounded-lg bg-primary text-sm font-bold text-white shadow-[0_10px_24px_rgba(230,26,36,0.28)] transition-colors duration-200 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending Enquiry..." : data.form.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}