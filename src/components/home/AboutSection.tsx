import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";
import { FadeIn } from "@/components/common/FadeIn";

const PILLARS = [
  "Non-invasive, individualized constitutional consultations",
  "Dedicated pediatric, women's health, and chronic care support",
  "Accessible clinics in Sithalapakkam (Chennai) & Sivanandhapuram (Coimbatore)",
];

export function AboutSection() {
  return (
    <section className="py-10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-14">
          {/* Image Composition */}
          <FadeIn className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] shadow-[0_20px_50px_-20px_rgba(16,44,70,0.18)] sm:rounded-[2.25rem] sm:rounded-bl-[5rem]">
                <Image
                  src="/images/clinic/clinic-office.jpg"
                  alt="Spectrum Sai Homoeo Multi-Specialty Clinic consultation room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-3.5 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs sm:gap-4 sm:rounded-3xl sm:bg-white sm:p-4 sm:shadow-lg">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/clinic/clinic-interior.jpg"
                    alt="Spectrum Sai Homoeo clinic interior"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-base text-[#102C46] !text-left">
                    Treating People, Not Just Symptoms
                  </p>
                  <p className="text-xs text-[#4f677d] !text-left">
                    Near Medavakkam, Chennai &amp; Coimbatore
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Editorial Copy */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Spectrum Sai"
              title="Healthcare That Begins With Understanding You."
              description="At Spectrum Sai Homoeo Multi-Specialty Clinic, we believe everyone deserves thoughtful, individualized care. With over 45 years of trusted clinical experience, our practice combines traditional homeopathic wisdom with attentive, patient-first consultations."
            />

            <p className="mt-3.5 max-w-2xl text-justify text-sm leading-relaxed text-[#4f677d] sm:mt-4 sm:text-base">
              Founded by{" "}
              <span className="inline-block whitespace-nowrap">
                Dr. Sujatha Gopinath, BHMS,
              </span>{" "}
              and co-founded by{" "}
              <span className="inline-block whitespace-nowrap">
                Dr. D. Gopinath, BHMS,
              </span>{" "}
              our clinics in Sithalapakkam (Chennai) and Sivanandhapuram
              (Coimbatore) welcome families seeking gentle, personalized support
              for both acute and long-standing health concerns.
            </p>

            <ul className="mt-5 max-w-2xl space-y-2.5 sm:mt-6 sm:space-y-3">
              {PILLARS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#24415c]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4f7d58]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <PillButton href="/about" variant="secondary" showArrow>
                Discover Our Story
              </PillButton>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
