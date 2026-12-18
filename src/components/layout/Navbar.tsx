"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS } from "@/content/navigation";
import { SITE_CONFIG } from "@/content/site-config";
import { PillButton } from "@/components/common/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-2.5 z-50 mx-auto w-full max-w-7xl px-3 sm:top-4 sm:px-6">
      <div className="flex items-center justify-between gap-2 rounded-full border border-[#dce7df] bg-white/95 px-3 py-2 shadow-[0_12px_36px_-14px_rgba(16,44,70,0.18)] backdrop-blur-md sm:gap-3 sm:px-6 sm:py-2.5">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46]"
          aria-label="Spectrum Sai Homoeo Multi-Specialty Clinic Home"
        >
          <Image
            src="/images/logo/logo-whatsapp.png"
            alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
            width={200}
            height={32}
            priority
            className="h-6 w-auto object-contain sm:h-8"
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
          <a
            href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 font-display text-xs font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4] xl:inline-flex"
            aria-label={`Call ${SITE_CONFIG.primaryPhone}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#4f7d58]" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhone}</span>
          </a>

          <div className="hidden md:block">
            <PillButton href="/appointment" size="sm">
              Book Appointment
            </PillButton>
          </div>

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
            <PillButton
              href="/appointment"
              size="md"
              showArrow
              className="w-full"
            >
              Book Appointment
            </PillButton>
            <a
              href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#102C46]/25 px-4 py-2.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4]"
            >
              <Phone className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
              <span>Call {SITE_CONFIG.primaryPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
