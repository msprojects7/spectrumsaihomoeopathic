import { Phone, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/content/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";

export const metadata = buildMetadata({
  title: "Book an Appointment | Spectrum Sai Homoeo Clinic",
  description:
    "Request a homeopathic consultation at Spectrum Sai Homoeo Multi-Specialty Clinic in Chennai or Coimbatore via WhatsApp, phone, or email.",
  path: "/appointment",
});

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string }>;
}) {
  const { treatment } = await searchParams;
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-6 pt-4 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Book Appointment", path: "/appointment" },
            ]}
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46] sm:px-3.5 sm:py-1 sm:text-xs">
            Consultation Enquiry
          </span>
          <h1 className="heading-hero mt-3 max-w-3xl font-serif text-[#102C46] sm:mt-4">
            Book Your Consultation
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#24415c] sm:mt-4 sm:text-base">
            Schedule an in-clinic visit at Sithalapakkam (Chennai) or
            Sivanandhapuram (Coimbatore). Our clinic team confirms available
            slots directly via WhatsApp, phone, or email.
          </p>
        </div>
      </section>

      <section className="py-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <AppointmentForm defaultTreatment={treatment ?? ""} />
            </div>

            <aside className="space-y-4 sm:space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-4 sm:rounded-[2rem] sm:p-7">
                <h2 className="font-serif text-xl text-[#102C46] sm:text-2xl">
                  Prefer Direct Contact?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4f677d] sm:mt-2 sm:text-sm">
                  You can call or message our clinic reception directly during
                  consultation hours.
                </p>

                <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#102C46] px-4 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#193d5f] sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#102C46]/25 bg-white px-4 py-2.5 font-display text-xs font-semibold text-[#102C46] hover:bg-[#DCEFE3]/40 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <Phone className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
                    <span>Chennai: {SITE_CONFIG.primaryPhone}</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#102C46]/25 bg-white px-4 py-2.5 font-display text-xs font-semibold text-[#102C46] hover:bg-[#DCEFE3]/40 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <Phone className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
                    <span>Coimbatore: {SITE_CONFIG.secondaryPhone}</span>
                  </a>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#dce7df] pt-4 text-xs text-[#24415c] sm:mt-6 sm:space-y-2.5 sm:pt-5">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#4f7d58]" aria-hidden="true" />
                    <span>Hours: {SITE_CONFIG.openingHours.summary}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4f7d58]"
                      aria-hidden="true"
                    />
                    <span>
                      Submitting the form opens a direct WhatsApp enquiry—slots
                      are confirmed by our clinic coordinator.
                    </span>
                  </p>
                </div>
              </div>

              <MedicalDisclaimer />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
