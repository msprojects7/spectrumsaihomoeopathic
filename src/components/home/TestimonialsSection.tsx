import Image from "next/image";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/content/site-config";
import { SectionHeading } from "@/components/common/SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Stories"
          title="What Our Patients Share About Their Care"
          description="Authentic feedback shared by patients who consulted at Spectrum Sai Homoeo. Individual responses vary from person to person."
          align="center"
          className="max-w-5xl"
          titleClassName="lg:whitespace-nowrap"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#dce7df] bg-white p-5 shadow-[0_14px_40px_-20px_rgba(16,44,70,0.14)] sm:rounded-[2rem] sm:p-7"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] sm:h-10 sm:w-10 sm:rounded-2xl">
                  <Quote className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[13px] leading-relaxed text-[#24415c] sm:mt-4 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#dce7df] pt-5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#dce7df]">
                  <Image
                    src={item.image}
                    alt={`${item.patientName} — Spectrum Sai Homoeo patient`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg text-[#102C46]">
                    {item.patientName}
                  </p>
                  <p className="font-display text-xs font-medium text-[#4f7d58]">
                    {item.condition}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
