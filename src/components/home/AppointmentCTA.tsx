import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PillButton } from "@/components/common/Button";

export function AppointmentCTA() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section className="py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#102C46] px-5 py-8 text-white shadow-[0_24px_60px_-20px_rgba(16,44,70,0.4)] sm:rounded-[3.25rem] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#DCEFE3]/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#A7C9A9]/15 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-[#DCEFE3] sm:px-3.5 sm:text-xs">
                Personalized Consultations
              </span>
              <h2 className="mt-3 font-serif text-2xl leading-tight text-white sm:mt-4 sm:text-4xl">
                Your Health Journey Starts With a Conversation.
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-base">
                Speak directly with our clinic team in Chennai or Coimbatore to
                schedule an in-clinic consultation at your convenience.
              </p>
            </div>

            <div className="grid w-full shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:w-auto lg:min-w-[540px]">
              <PillButton
                href="/appointment"
                variant="white"
                size="md"
                showArrow
                className="h-11 w-full px-4 text-xs sm:text-sm"
              >
                Book Appointment
              </PillButton>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-[#DCEFE3] hover:text-[#102C46] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-white/10 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#A7C9A9]" aria-hidden="true" />
                <span>{SITE_CONFIG.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
