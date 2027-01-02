import Image from "next/image";
import { Phone } from "lucide-react";
import { DOCTORS } from "@/content/doctors";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";
import { FadeIn } from "@/components/common/FadeIn";

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Consulting Doctors"
          title="Dedicated & Experienced Homeopathic Physicians"
          description="Meet the chief doctors leading compassionate, personalized consultations at our Chennai and Coimbatore clinics."
          align="center"
          className="max-w-5xl"
          titleClassName="lg:whitespace-nowrap"
        />

        <div className="mx-auto mt-8 grid max-w-3xl gap-6 lg:grid-cols-2">
          {DOCTORS.map((doc, idx) => (
            <FadeIn key={doc.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-4 sm:rounded-3xl sm:p-5">
                <div className="relative h-60 w-full shrink-0 overflow-hidden rounded-2xl border border-[#dce7df] bg-white sm:h-64">
                  <Image
                    src={doc.image}
                    alt={`${doc.name}, ${doc.credentials} — ${doc.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3.5 flex flex-1 flex-col sm:mt-4">
                  <span className="inline-block w-fit rounded-full bg-[#DCEFE3] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#102C46]">
                    {doc.role}
                  </span>
                  <h3 className="mt-2 font-serif text-lg text-[#102C46] sm:text-xl">
                    {doc.name}, {doc.credentials}
                  </h3>
                  <p className="mt-1.5 flex-1 text-justify text-xs leading-relaxed text-[#4f677d] sm:text-[13px]">
                    {doc.shortBio}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <PillButton
                      href={`/appointment?location=${
                        doc.id === "dr-d-gopinath" ? "coimbatore" : "chennai"
                      }`}
                      size="sm"
                      showArrow
                      className="h-9 w-full px-2 text-[11px] sm:h-10 sm:px-3 sm:text-xs"
                    >
                      Book Appointment
                    </PillButton>
                    <a
                      href={`tel:${doc.phone.replace(/\s+/g, "")}`}
                      className="inline-flex h-9 w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#102C46]/25 bg-white px-2 font-display text-[11px] font-semibold text-[#102C46] transition-colors hover:bg-[#DCEFE3]/40 sm:h-10 sm:px-3 sm:text-xs"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#4f7d58]" aria-hidden="true" />
                      <span>{doc.phone}</span>
                    </a>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
