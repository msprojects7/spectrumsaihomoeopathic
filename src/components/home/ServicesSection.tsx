import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HEALTHCARE_SERVICES } from "@/content/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";

export function ServicesSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Healthcare Services"
            title="Comprehensive Multi-Specialty Homeopathic Care"
            description="Twelve dedicated clinical departments supporting respiratory, joint, skin, hormonal, digestive, and metabolic wellness."
          />
          <PillButton href="/services" variant="secondary" showArrow>
            View All Services
          </PillButton>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {HEALTHCARE_SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A7C9A9] hover:bg-[#F4F7F4] sm:rounded-[1.75rem]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#F4F7F4]">
                <Image
                  src={service.image}
                  alt={`${service.title} care at Spectrum Sai Homoeo`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-serif text-lg text-[#102C46] sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-[#4f677d] sm:mt-2 sm:text-sm">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#4f7d58] group-hover:text-[#102C46]">
                  <span>Explore Care</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
