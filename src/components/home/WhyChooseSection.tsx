import { HeartHandshake, Compass, Award, MessageSquareHeart, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";

const REASONS = [
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description:
      "No copy-paste prescriptions. Your symptoms, daily routine, emotional triggers, and medical history shape your individual care plan.",
  },
  {
    icon: Compass,
    title: "Whole-Person Approach",
    description:
      "We look at the full clinical picture—sleep, digestion, stress, and immunity—rather than isolating a single complaint.",
  },
  {
    icon: Award,
    title: "Experienced Practitioners",
    description:
      "Guided by 2nd-generation homeopathic physicians Dr. D. Gopinath, BHMS, and Dr. Sujatha Gopinath, BHMS, bringing over 45 years of clinical legacy.",
  },
  {
    icon: MessageSquareHeart,
    title: "Patient-Centred Consultations",
    description:
      "Unhurried consultations where you are heard with empathy, clarity, and honest medical guidance at every step.",
  },
  {
    icon: Users,
    title: "Family-Oriented Care",
    description:
      "Gentle, thoughtful homeopathic consultations suitable for children, adults, and senior family members.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#dce7df] bg-[#DCEFE3]/45 p-4 sm:rounded-[3rem] sm:p-10 lg:p-14">
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Choose Spectrum Sai"
                title="Rooted in Experience. Built Around Your Story."
                description="We combine classical homeopathic principles with transparent, responsible medical communication."
              />
              <div className="mt-5 sm:mt-6">
                <MedicalDisclaimer />
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
              {REASONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`rounded-2xl border border-[#dce7df] bg-white p-4 sm:rounded-3xl sm:p-6 ${
                      idx === 4 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] sm:h-10 sm:w-10 sm:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-serif text-lg text-[#102C46] sm:mt-4 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4f677d] sm:mt-2 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
