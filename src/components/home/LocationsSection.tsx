import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { CLINIC_LOCATIONS } from "@/content/site-config";
import { SectionHeading } from "@/components/common/SectionHeading";

export function LocationsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Clinics"
          title="Visit Spectrum Sai Homoeo in Chennai & Coimbatore"
          description="Two welcoming multi-specialty clinics in Tamil Nadu, open morning and evening for family consultations."
          align="center"
          className="max-w-5xl"
          titleClassName="lg:whitespace-nowrap"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {CLINIC_LOCATIONS.map((loc) => (
            <article
              key={loc.id}
              className="flex flex-col justify-between rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-5 sm:rounded-[2rem] sm:p-8"
            >
              <div>
                <span className="inline-block rounded-full bg-[#DCEFE3] px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
                  {loc.city}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-[#102C46]">
                  {loc.name}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-[#24415c]">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4f7d58]"
                      aria-hidden="true"
                    />
                    <span>{loc.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#4f7d58]"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                      className="font-semibold text-[#102C46] hover:text-[#4f7d58]"
                    >
                      {loc.phone}
                    </a>
                    <span className="text-[#4f677d]">
                      ({loc.doctorInCharge})
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#4f7d58]"
                      aria-hidden="true"
                    />
                    <span>{loc.hours}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#dce7df] pt-5">
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#102C46] px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#193d5f]"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#102C46]/25 bg-white px-5 py-2.5 font-display text-xs font-semibold text-[#102C46] transition-colors hover:bg-[#DCEFE3]/40"
                >
                  <Phone className="h-3.5 w-3.5 text-[#4f7d58]" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
