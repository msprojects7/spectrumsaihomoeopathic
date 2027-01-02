import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export const metadata = buildMetadata({
  title: "Special Treatments | Spectrum Sai Homoeo Clinic",
  description:
    "Explore Spectrum Sai Homoeo's special treatments including Autism/ADHD, Scalp Psoriasis, PCOD/Thyroid, Hair Fall, Gall Stone, Adenosis, and Knee Degeneration.",
  path: "/special-treatments",
});

export default function SpecialTreatmentsPage() {
  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-5 pt-4 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Special Treatments", path: "/special-treatments" },
            ]}
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46] sm:px-3.5 sm:py-1 sm:text-xs">
            Focused Clinical Programs
          </span>
          <h1 className="mt-2.5 max-w-3xl font-serif text-[1.4rem] leading-[1.18] text-[#102C46] sm:mt-4 sm:text-4xl lg:text-[3.25rem] lg:leading-[1.14]">
            Our Special Treatments
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#24415c] sm:mt-4 sm:text-lg">
            Individualized homeopathic care plans tailored to chronic,
            developmental, hormonal, dermatological, and musculoskeletal
            concerns.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SPECIAL_TREATMENTS.map((treatment) => (
              <article
                key={treatment.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(16,44,70,0.16)] sm:rounded-[2rem]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#F4F7F4]">
                  <Image
                    src={treatment.image}
                    alt={treatment.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-semibold text-[#102C46]">
                    {treatment.eyebrow}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <h2 className="font-serif text-xl text-[#102C46] sm:text-2xl">
                    {treatment.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4f677d] sm:mt-2.5 sm:text-sm">
                    {treatment.shortDescription}
                  </p>

                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#dce7df] pt-4">
                    {treatment.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-xs font-medium text-[#24415c]"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#4f7d58]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#dce7df] pt-4">
                    {treatment.hasDetailPage ? (
                      <Link
                        href={`/special-treatments/${treatment.slug}`}
                        className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#102C46] hover:text-[#4f7d58]"
                      >
                        <span>
                          Read Full Guide
                          <span className="sr-only"> on {treatment.title}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className="font-display text-xs font-medium text-[#4f677d]">
                        In-Clinic Consultation
                      </span>
                    )}

                    <Link
                      href={`/appointment?treatment=${encodeURIComponent(treatment.title)}`}
                      aria-label={`Book enquiry for ${treatment.title}`}
                      className="shrink-0 rounded-full bg-[#DCEFE3] px-4 py-1.5 font-display text-xs font-semibold text-[#102C46] transition-colors hover:bg-[#A7C9A9]/60"
                    >
                      Book Enquiry
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <MedicalDisclaimer />
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
