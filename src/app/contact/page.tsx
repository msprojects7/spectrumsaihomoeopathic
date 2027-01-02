import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { CLINIC_LOCATIONS, SITE_CONFIG } from "@/content/site-config";
import { DOCTORS } from "@/content/doctors";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export const metadata = buildMetadata({
  title: "Contact Us | Chennai & Coimbatore Clinics | Spectrum Sai Homoeo",
  description:
    "Contact Spectrum Sai Homoeo Multi-Specialty Clinic in Sithalapakkam (Chennai) and Sivanandhapuram (Coimbatore). Call +91 99625 55605 / +91 99625 55604 or reach out via WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
                Get In Touch
              </span>
              <h1 className="heading-hero mt-4 font-serif text-[#102C46]">
                Contact Spectrum Sai Homoeo
              </h1>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#24415c] sm:mt-4 sm:text-base">
                Reach our Chennai or Coimbatore clinics by phone, WhatsApp, or
                email during consultation hours ({SITE_CONFIG.openingHours.summary}).
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
                <a
                  href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#102C46] px-2.5 py-2 font-display text-[11px] font-semibold text-white transition-colors hover:bg-[#193d5f] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.primaryPhone}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#102C46]/25 bg-white px-2.5 py-2 font-display text-[11px] font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#4f7d58] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#dce7df] bg-white shadow-lg sm:rounded-[2.25rem]">
                <Image
                  src="/images/Warm clinic reception conversation.png"
                  alt="Warm clinic reception conversation at Spectrum Sai Homoeo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Clinic Details Column */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-5">
              {CLINIC_LOCATIONS.map((loc) => (
                <article
                  key={loc.id}
                  className="rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-3.5 sm:rounded-[2rem] sm:p-7"
                >
                  <span className="inline-block rounded-full bg-[#DCEFE3] px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46] sm:px-3 sm:py-1 sm:text-xs">
                    {loc.city} Clinic
                  </span>
                  <h2 className="mt-2 whitespace-nowrap font-serif text-[clamp(0.95rem,4.2vw,1.25rem)] text-[#102C46] sm:mt-3 sm:whitespace-normal sm:text-2xl">
                    {loc.name}
                  </h2>
                  <div className="mt-2.5 space-y-1.5 text-xs text-[#24415c] sm:mt-4 sm:space-y-2.5 sm:text-sm">
                    <p className="flex items-start gap-2 sm:gap-2.5">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4f7d58] sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                      <span>{loc.fullAddress}</span>
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 sm:gap-x-2.5">
                      <Phone
                        className="h-3.5 w-3.5 shrink-0 text-[#4f7d58] sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                        className="font-semibold text-[#102C46] hover:text-[#4f7d58]"
                      >
                        {loc.phone}
                      </a>
                      <span className="text-[11px] text-[#4f677d] sm:text-xs">
                        ({loc.doctorInCharge})
                      </span>
                    </p>
                    <p className="flex items-center gap-2 sm:gap-2.5">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-[#4f7d58] sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                      <span>{loc.hours}</span>
                    </p>
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:gap-2.5">
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#102C46] px-2.5 py-2 font-display text-[11px] font-semibold text-white hover:bg-[#193d5f] sm:gap-2 sm:px-4 sm:text-xs"
                    >
                      <span className="truncate">Google Maps</span>
                      <ExternalLink className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(undefined, loc.phone.replace(/[^\d]/g, ""))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message ${loc.city} Clinic on WhatsApp`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4f7d58]/30 bg-[#DCEFE3] px-2.5 py-2 font-display text-[11px] font-semibold text-[#102C46] transition-colors hover:bg-[#A7C9A9]/60 sm:gap-2 sm:px-4 sm:text-xs"
                    >
                      <MessageCircle className="h-3 w-3 shrink-0 text-[#4f7d58] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span className="truncate">WhatsApp {loc.city}</span>
                    </a>
                  </div>
                </article>
              ))}

              <div className="rounded-2xl border border-[#dce7df] bg-white p-3.5 sm:rounded-[2rem] sm:p-7">
                <h2 className="font-serif text-lg text-[#102C46] sm:text-2xl">
                  Direct Doctor Lines &amp; Email
                </h2>
                <div className="mt-3 space-y-2 text-xs text-[#24415c] sm:mt-4 sm:space-y-3 sm:text-sm">
                  {DOCTORS.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F7F4] px-3 py-2 sm:rounded-2xl sm:px-4 sm:py-3"
                    >
                      <span className="min-w-0 truncate font-semibold text-[#102C46]">
                        {doc.name}, {doc.credentials}
                      </span>
                      <a
                        href={`tel:${doc.phone.replace(/\s+/g, "")}`}
                        className="shrink-0 whitespace-nowrap font-display font-semibold text-[#4f7d58] hover:text-[#102C46]"
                      >
                        {doc.phone}
                      </a>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 rounded-xl bg-[#F4F7F4] px-3 py-2 sm:gap-2.5 sm:bg-transparent sm:px-0 sm:py-0 sm:pt-2">
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#4f7d58] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="break-all font-semibold text-[#102C46] hover:text-[#4f7d58]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
