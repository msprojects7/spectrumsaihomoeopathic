import Image from "next/image";
import { CheckCircle2, Eye, Target, HeartHandshake, Stethoscope, Baby } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { getDoctorsSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";

export const metadata = buildMetadata({
  title: "About Us | Spectrum Sai Homoeo Multi-Specialty Clinic",
  description:
    "Learn about Spectrum Sai Homoeo Multi-Specialty Clinic—2nd-generation homeopathic doctors with over 45 years of clinical legacy in Chennai and Coimbatore.",
  path: "/about",
});

const FOCUS_PILLARS = [
  {
    icon: Stethoscope,
    title: "Non-Surgical, Conservative Support",
    description:
      "We offer individualized homeopathic care aimed at supporting natural recovery for concerns such as tonsillitis, nasal polyps, kidney stone tendencies, and hemorrhoids—while always advising timely surgical evaluation whenever clinically necessary.",
    image: "/images/gallery/gallery-01.jpg",
  },
  {
    icon: HeartHandshake,
    title: "Homeopathic Specialties",
    description:
      "Individualized, non-invasive care plans for Autism & ADHD, scalp psoriasis, blood pressure, cholesterol, fistula, hair fall, ligament strains, PCOD, and bone and joint wellness.",
    image: "/images/gallery/gallery-03.jpg",
  },
  {
    icon: Baby,
    title: "Compassionate Pediatric Care",
    description:
      "Gentle, child-friendly homeopathic consultations supporting children with Autism, ADHD, recurrent respiratory sensitivity, allergies, and everyday developmental wellness.",
    image: "/images/blog/childhood-asthma.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getDoctorsSchema()} />

      {/* Inner Page Hero */}
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />

          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
            Discover Who We Are
          </span>

          <h1 className="mt-3 text-left whitespace-nowrap font-serif text-[15px] leading-tight text-[#102C46] sm:text-center sm:text-2xl xl:text-3xl">
            Healing Naturally, Caring Compassionately.
          </h1>

          <div className="mt-3 rounded-2xl border border-[#dce7df] bg-white/90 p-3 shadow-sm sm:mt-4 sm:rounded-3xl sm:p-6">
            <div className="grid items-stretch gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-8">
              {/* Left on Desktop: Storefront Image */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[21/9] min-h-[140px] w-full overflow-hidden rounded-xl border border-[#dce7df] bg-white shadow-sm sm:h-full sm:min-h-[180px] sm:rounded-2xl">
                  <Image
                    src="/images/logo/about-storefront.jpg"
                    alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover object-left"
                  />
                </div>
              </div>

              {/* Right on Desktop: Editorial Copy + Stats */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <p className="!text-justify text-xs leading-relaxed text-[#24415c] sm:text-[15px]">
                    At Spectrum Sai Homoeo Multi-Specialty Clinic, we provide
                    attentive homeopathic care tailored to your unique needs.
                    Our dedicated doctors prioritize patient-centred
                    consultations, natural support, and respectful guidance
                    every step of the way.
                  </p>
                  <p className="!text-justify text-xs leading-relaxed text-[#24415c] sm:text-[15px]">
                    Founded by{" "}
                    <span className="inline-block whitespace-nowrap">
                      Dr. Sujatha Gopinath, BHMS,
                    </span>{" "}
                    and co-founded by{" "}
                    <span className="inline-block whitespace-nowrap">
                      Dr. D. Gopinath, BHMS,
                    </span>{" "}
                    our clinics in Sithalapakkam (Chennai) and Sivanandhapuram
                    (Coimbatore) welcome families seeking gentle, personalized
                    support for both acute and long-standing health concerns.
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-[#dce7df] pt-3 text-center sm:mt-4 sm:gap-2 sm:pt-4">
                  <div>
                    <p className="font-serif text-base text-[#102C46] !text-center sm:text-xl">
                      45+
                    </p>
                    <p className="font-display text-[clamp(0.45rem,1.9vw,0.625rem)] font-semibold uppercase leading-tight tracking-normal text-[#4f7d58] !text-center sm:tracking-wider">
                      <span className="block whitespace-nowrap">Years of Legacy</span>
                      <span className="block whitespace-nowrap">2nd Generation Doctors</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-base text-[#102C46] !text-center sm:text-xl">
                      50K+
                    </p>
                    <p className="font-display text-[9px] font-semibold uppercase leading-tight tracking-wide text-[#4f7d58] !text-center sm:text-[10px] sm:tracking-wider">
                      Happy Patients
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-base text-[#102C46] !text-center sm:text-xl">
                      2 Cities
                    </p>
                    <p className="font-display text-[9px] font-semibold uppercase leading-tight tracking-wide text-[#4f7d58] !text-center sm:text-[10px] sm:tracking-wider">
                      Chennai &amp; Coimbatore
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Centered Buttons */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:items-center sm:justify-center sm:gap-4">
            <PillButton
              href="/appointment"
              size="lg"
              showArrow
              className="w-full px-2 text-[11px] sm:w-auto sm:px-7 sm:text-sm"
            >
              Book Appointment
            </PillButton>
            <PillButton
              href="/special-treatments"
              variant="white"
              size="lg"
              className="w-full px-2 text-[11px] sm:w-auto sm:px-7 sm:text-sm"
            >
              Explore Special Treatments
            </PillButton>
          </div>
        </div>
      </section>

      {/* Why Choose Spectrum Sai */}
      <section className="py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Spectrum Sai"
            title="Complete, Patient-First Homeopathic Care"
            description="Thoughtful consultations designed around your health history, comfort, and long-term well-being."
          />

          <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-3">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] sm:rounded-[2rem]"
                >
                  <div className="relative h-40 w-full sm:h-52">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] sm:h-10 sm:w-10 sm:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 font-serif text-xl text-[#102C46] sm:mt-4 sm:text-2xl">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4f677d] sm:mt-2.5 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F4F7F4] py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#dce7df] bg-white p-4 sm:rounded-[2rem] sm:p-9">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Eye className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-xl text-[#102C46] sm:text-3xl">
                  Our Vision
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4f677d] sm:mt-4 sm:text-base">
                To be a trusted leader in conservative, holistic health
                solutions through personalized homeopathic consultations and
                ethical patient care.
              </p>
            </div>

            <div className="rounded-2xl border border-[#dce7df] bg-white p-4 sm:rounded-[2rem] sm:p-9">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCEFE3] text-[#102C46] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-xl text-[#102C46] sm:text-3xl">
                  Our Mission
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4f677d] sm:mt-4 sm:text-base">
                To provide compassionate, holistic homeopathic care that
                empowers patients and families to pursue lasting wellness
                naturally alongside appropriate medical supervision.
              </p>
            </div>
          </div>

          <div className="mt-6 sm:mt-8">
            <MedicalDisclaimer />
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <DoctorsSection />

      {/* Chief Doctor Skills Highlight */}
      <section className="pb-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#dce7df] bg-[#DCEFE3]/45 p-4 sm:rounded-[2rem] sm:p-10">
            <h2 className="font-serif text-xl text-[#102C46] sm:text-3xl">
              Clinical Philosophy &amp; Core Strengths
            </h2>
            <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
              {[
                "Holistic Healing Expertise",
                "Chronic Condition Management",
                "Compassionate Patient Care",
                "Personalized Care Solutions",
                "Careful Diagnostic Review",
                "Preventive Health Focus",
              ].map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-medium text-[#102C46] sm:gap-2.5 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#4f7d58]"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
