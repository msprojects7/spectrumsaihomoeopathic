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
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-6">
          {/* Block 1: Eyebrow + Heading (above image on both mobile and left column on desktop) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
            <SectionHeading
              eyebrow="About Spectrum Sai"
              title="Healthcare That Begins With Understanding You."
            />
          </div>

          {/* Block 2: Image Composition (below heading on both mobile and left column on desktop) */}
          <FadeIn className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="relative">
              <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] shadow-[0_20px_50px_-20px_rgba(16,44,70,0.18)] sm:rounded-[2.25rem]">
                <Image
                  src="/images/logo/about-storefront.jpg"
                  alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-left"
                />
              </div>
            </div>
          </FadeIn>

          {/* Block 3: Editorial Copy (below image on mobile, right column on desktop) */}
          <FadeIn
            delay={0.1}
            className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center"
          >
            <p className="max-w-2xl text-justify text-sm leading-relaxed text-[#4f677d] sm:text-base">
              At Spectrum Sai Homoeo Multi-Specialty Clinic, we believe everyone
              deserves thoughtful, individualized care. With over 45 years of
              clinical legacy led by 2nd-generation homeopathic doctors, our
              practice combines classical homeopathic wisdom with attentive,
              patient-first consultations.
            </p>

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
