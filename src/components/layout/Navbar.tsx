"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar, MapPin, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "@/content/navigation";
import { CLINIC_LOCATIONS } from "@/content/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"call" | "appointment" | null>(null);

  useEffect(() => {
    if (!mobileOpen && !modalMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setModalMode(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, modalMode]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-2.5 z-50 mx-auto w-full max-w-7xl px-3 sm:top-4 sm:px-6">
      <div className="flex items-center justify-between gap-2 rounded-full border border-[#dce7df] bg-white/95 px-3 py-1.5 shadow-[0_12px_36px_-14px_rgba(16,44,70,0.18)] backdrop-blur-md sm:gap-3 sm:px-6 sm:py-2">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46]"
          aria-label="Spectrum Sai Homoeo Multi-Specialty Clinic Home"
        >
          <Image
            src="/images/logo/spectrum-logo.png"
            alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
            width={185}
            height={28}
            priority
            className="h-6 w-auto object-contain sm:h-7"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 font-display text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46]",
                  active
                    ? "bg-[#DCEFE3] font-semibold text-[#102C46]"
                    : "text-[#24415c] hover:bg-[#F4F7F4] hover:text-[#102C46]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModalMode("call")}
            className="hidden items-center gap-1.5 rounded-full border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2 font-display text-xs font-semibold text-[#102C46] transition-colors hover:bg-[#DCEFE3] xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#4f7d58]" aria-hidden="true" />
            <span>Call Us</span>
          </button>

          <button
            type="button"
            onClick={() => setModalMode("appointment")}
            className="hidden items-center justify-center gap-2 rounded-full bg-[#102C46] px-5 py-2 font-display text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(16,44,70,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193d5f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46] md:inline-flex"
          >
            <span>Book Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dce7df] bg-[#F4F7F4] text-[#102C46] transition-colors hover:bg-[#DCEFE3] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="mt-2 rounded-3xl border border-[#dce7df] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(16,44,70,0.22)] lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-medium transition-colors",
                    active
                      ? "bg-[#DCEFE3] font-semibold text-[#102C46]"
                      : "text-[#24415c] hover:bg-[#F4F7F4]"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#4f7d58]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#dce7df] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setModalMode("appointment");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#102C46] px-5 py-2.5 font-display text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(16,44,70,0.45)] transition-colors hover:bg-[#193d5f]"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setModalMode("call");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#102C46]/25 px-4 py-2.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4]"
            >
              <Phone className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
              <span>Call Us</span>
            </button>
          </div>
        </div>
      )}

      {modalMode && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102C46]/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clinic-selector-title"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#dce7df] bg-white p-5 shadow-[0_24px_60px_-15px_rgba(16,44,70,0.3)] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEFE3] px-3 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46]">
                  {modalMode === "call" ? (
                    <>
                      <Phone className="h-3 w-3 text-[#4f7d58]" aria-hidden="true" />
                      Direct Clinic Call
                    </>
                  ) : (
                    <>
                      <Calendar className="h-3 w-3 text-[#4f7d58]" aria-hidden="true" />
                      Choose Clinic Location
                    </>
                  )}
                </span>
                <h2
                  id="clinic-selector-title"
                  className="mt-2 font-serif text-xl text-[#102C46] sm:text-2xl"
                >
                  {modalMode === "call"
                    ? "Select a Doctor to Call"
                    : "Select a Clinic for Appointment"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close popup"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dce7df] bg-[#F4F7F4] text-[#102C46] transition-colors hover:bg-[#DCEFE3]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {CLINIC_LOCATIONS.map((loc) =>
                modalMode === "call" ? (
                  <a
                    key={loc.id}
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    onClick={() => setModalMode(null)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-3.5 transition-colors hover:border-[#A7C9A9] hover:bg-[#DCEFE3]/60"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#4f7d58]">
                        {loc.city} Clinic
                      </p>
                      <p className="mt-0.5 font-serif text-base text-[#102C46]">
                        {loc.doctorInCharge}
                      </p>
                      <p className="mt-0.5 font-display text-xs font-semibold text-[#24415c]">
                        {loc.phone}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#102C46] text-white transition-transform group-hover:scale-105">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <Link
                    key={loc.id}
                    href={`/appointment?location=${loc.id}`}
                    onClick={() => setModalMode(null)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-3.5 transition-colors hover:border-[#A7C9A9] hover:bg-[#DCEFE3]/60"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#4f7d58]">
                        {loc.city} Clinic
                      </p>
                      <p className="mt-0.5 font-serif text-base text-[#102C46]">
                        {loc.doctorInCharge}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#4f677d]">
                        <MapPin className="h-3 w-3 shrink-0 text-[#4f7d58]" aria-hidden="true" />
                        <span className="truncate">{loc.addressLines[0]}</span>
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#102C46] text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
