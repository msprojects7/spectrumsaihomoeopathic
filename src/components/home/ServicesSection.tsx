import Link from "next/link";
import {
  Wind,
  Activity,
  Bone,
  Sparkles,
  HeartHandshake,
  Droplets,
  Brain,
  Utensils,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  Leaf,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { HEALTHCARE_SERVICES } from "@/content/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";

const ICON_MAP: Record<string, LucideIcon> = {
  Wind,
  Activity,
  Bone,
  Sparkles,
  HeartHandshake,
  Droplets,
  Brain,
  Utensils,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  Leaf,
};

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {HEALTHCARE_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName] ?? Leaf;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#dce7df] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A7C9A9] hover:bg-[#F4F7F4] sm:rounded-[1.75rem] sm:p-6"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] transition-colors group-hover:bg-[#102C46] group-hover:text-white sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-serif text-lg text-[#102C46] sm:mt-4 sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-[#4f677d] sm:mt-2 sm:text-sm">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#4f7d58] group-hover:text-[#102C46]">
                  <span>Explore Care</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
