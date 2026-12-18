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
    "Learn about Spectrum Sai Homoeo Multi-Specialty Clinic—over 45 years of experience in personalized, non-invasive homeopathic care in Chennai and Coimbatore.",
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
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
                Discover Who We Are
              </span>
              <h1 className="heading-hero mt-4 font-serif text-[#102C46]">
                Healing Naturally, Caring Compassionately.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#24415c] sm:text-lg">
                At Spectrum Sai Homoeo Multi-Specialty Clinic, we provide
                attentive homeopathic care tailored to your unique needs. Our
                dedicated doctors prioritize patient-centred consultations,
                natural support, and respectful guidance every step of the way.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PillButton href="/appointment" size="lg" showArrow>
                  Book Appointment
                </PillButton>
                <PillButton href="/special-treatments" variant="white" size="lg">
                  Explore Special Treatments
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] border border-[#dce7df] bg-white shadow-lg">
                <Image
                  src="/images/clinic/clinic-office.jpg"
                  alt="Spectrum Sai Homoeo Multi-Specialty Clinic"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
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
      <section className="bg-[#F4F7F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-[#dce7df] bg-white p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCEFE3] text-[#102C46]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-2xl text-[#102C46] sm:text-3xl">
                  Our Vision
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#4f677d]">
                To be a trusted leader in conservative, holistic health
                solutions through personalized homeopathic consultations and
                ethical patient care.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#dce7df] bg-white p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCEFE3] text-[#102C46]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-2xl text-[#102C46] sm:text-3xl">
                  Our Mission
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#4f677d]">
                To provide compassionate, holistic homeopathic care that
                empowers patients and families to pursue lasting wellness
                naturally alongside appropriate medical supervision.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <MedicalDisclaimer />
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <DoctorsSection />

      {/* Chief Doctor Skills Highlight */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#dce7df] bg-[#DCEFE3]/45 p-7 sm:p-10">
            <h2 className="font-serif text-2xl text-[#102C46] sm:text-3xl">
              Clinical Philosophy &amp; Core Strengths
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#102C46]"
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
