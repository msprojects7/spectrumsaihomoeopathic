import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { CLINIC_LOCATIONS, SITE_CONFIG } from "@/content/site-config";
import {
  FOOTER_SERVICES,
  FOOTER_SPECIAL_TREATMENTS,
  NAV_LINKS,
} from "@/content/navigation";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

export function Footer() {
  return (
    <footer className="mt-10 rounded-t-3xl bg-[#102C46] text-white sm:mt-16 sm:rounded-t-[3rem]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm"
            >
              <Image
                src="/images/logo/spectrum-logo.png"
                alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
                width={215}
                height={32}
                className="h-7 w-auto object-contain sm:h-8"
              />
            </Link>
            <p className="mt-4 max-w-sm text-justify text-xs leading-relaxed text-white/80 sm:text-sm">
              Trusted, personalized homeopathic healthcare in Chennai and
              Coimbatore. Combining over 45 years of 2nd-generation homeopathic
              expertise with compassionate, whole-person consultations for every
              generation.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spectrum Sai Homoeo on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#A7C9A9] hover:bg-[#A7C9A9] hover:text-[#102C46]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5Z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spectrum Sai Homoeo on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#A7C9A9] hover:bg-[#A7C9A9] hover:text-[#102C46]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#A7C9A9]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#DCEFE3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment"
                  className="transition-colors hover:text-[#DCEFE3]"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Special Treatments & Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#A7C9A9]">
              Special Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_SPECIAL_TREATMENTS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#DCEFE3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-[#A7C9A9]">
              Core Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#DCEFE3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Locations & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#A7C9A9]">
              Clinics & Hours
            </h3>
            <div className="mt-4 space-y-4 text-sm text-white/80">
              {CLINIC_LOCATIONS.map((loc) => (
                <div key={loc.id} className="space-y-1">
                  <p className="font-display font-semibold text-white">
                    {loc.city} Clinic
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A7C9A9]"
                      aria-hidden="true"
                    />
                    <span>{loc.fullAddress}</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#A7C9A9]"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#DCEFE3]"
                    >
                      {loc.phone}
                    </a>
                    <span className="text-xs text-white/65">
                      ({loc.doctorInCharge})
                    </span>
                  </p>
                </div>
              ))}

              <p className="flex items-center gap-2 pt-1">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#A7C9A9]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all hover:text-[#DCEFE3]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>

              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A7C9A9]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.openingHours.summary}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Medical Responsibility & Copyright */}
        <div className="mt-10">
          <p className="text-justify text-xs leading-relaxed text-white/65">
            <strong>Medical Information Notice:</strong>{" "}
            {SITE_CONFIG.medicalDisclaimer}
          </p>
          <div className="mt-6 border-t border-white/15 pt-6 text-center text-xs text-white/65">
            <p className="text-center">
              © <CopyrightYear /> {SITE_CONFIG.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
