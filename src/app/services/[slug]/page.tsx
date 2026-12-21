import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { HEALTHCARE_SERVICES } from "@/content/services";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { BLOG_ARTICLES } from "@/content/blog";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { PillButton } from "@/components/common/Button";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export function generateStaticParams() {
  return HEALTHCARE_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = HEALTHCARE_SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "Healthcare services at Spectrum Sai Homoeo.",
      path: `/services/${slug}`,
    });
  }
  return buildMetadata({
    title: `${service.title} | Homeopathic Care`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = HEALTHCARE_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedTreatments = SPECIAL_TREATMENTS.filter(
    (t) => service.relatedTreatmentSlugs.includes(t.slug) && t.hasDetailPage
  );
  const relatedBlogs = BLOG_ARTICLES.filter((b) =>
    service.relatedBlogSlugs.includes(b.slug)
  );

  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
                Multi-Specialty Homeopathy
              </span>
              <h1 className="heading-hero mt-4 font-serif text-[#102C46]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#24415c] sm:text-lg">
                {service.shortDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PillButton
                  href={`/appointment?treatment=${encodeURIComponent(service.title)}`}
                  size="lg"
                  showArrow
                >
                  Book Consultation
                </PillButton>
                <PillButton href="/services" variant="white" size="lg">
                  All Services
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-video overflow-hidden rounded-[2.25rem] border border-[#dce7df] bg-white shadow-lg">
                <Image
                  src={service.image}
                  alt={service.title}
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

      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <h2 className="heading-sub font-serif text-[#102C46]">
              Clinical Overview
            </h2>
            {service.overview.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#24415c]">
                {p}
              </p>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-[#dce7df] bg-[#F4F7F4] p-6 sm:p-7">
              <h2 className="font-serif text-2xl text-[#102C46]">
                Key Focus Areas
              </h2>
              <ul className="mt-4 space-y-3">
                {service.keyFocusAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#24415c]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4f7d58]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[#dce7df] bg-[#DCEFE3]/45 p-6 sm:p-7">
              <h2 className="font-serif text-2xl text-[#102C46]">
                What to Expect in Consultation
              </h2>
              <ul className="mt-4 space-y-3">
                {service.consultationProcess.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#24415c]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#102C46]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {service.faqs.length > 0 && (
            <div className="space-y-4">
              <h2 className="heading-sub font-serif text-[#102C46]">
                Frequently Asked Questions
              </h2>
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-3xl border border-[#dce7df] bg-[#F4F7F4] p-6"
                >
                  <h3 className="font-serif text-lg text-[#102C46]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4f677d]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          )}

          <MedicalDisclaimer extraNote={service.medicalNote} />

          {(relatedTreatments.length > 0 || relatedBlogs.length > 0) && (
            <div className="grid gap-6 border-t border-[#dce7df] pt-8 md:grid-cols-2">
              {relatedTreatments.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl text-[#102C46]">
                    Related Special Treatments
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {relatedTreatments.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/special-treatments/${t.slug}`}
                        className="flex items-center justify-between rounded-2xl border border-[#dce7df] bg-[#F4F7F4] px-4 py-3 text-sm font-semibold text-[#102C46] hover:bg-[#DCEFE3]"
                      >
                        <span>{t.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedBlogs.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl text-[#102C46]">
                    Related Health Articles
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {relatedBlogs.map((b) => (
                      <Link
                        key={b.slug}
                        href={`/blog/${b.slug}`}
                        className="flex items-center justify-between rounded-2xl border border-[#dce7df] bg-[#F4F7F4] px-4 py-3 text-sm font-semibold text-[#102C46] hover:bg-[#DCEFE3]"
                      >
                        <span className="line-clamp-1">{b.title}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
