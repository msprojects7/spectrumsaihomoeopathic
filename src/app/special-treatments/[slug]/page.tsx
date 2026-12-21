import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { HEALTHCARE_SERVICES } from "@/content/services";
import { BLOG_ARTICLES } from "@/content/blog";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { PillButton } from "@/components/common/Button";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export function generateStaticParams() {
  return SPECIAL_TREATMENTS.filter((t) => t.hasDetailPage).map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = SPECIAL_TREATMENTS.find(
    (t) => t.slug === slug && t.hasDetailPage
  );
  if (!treatment) {
    return buildMetadata({
      title: "Treatment Not Found",
      description: "Special treatment details at Spectrum Sai Homoeo.",
      path: `/special-treatments/${slug}`,
    });
  }
  return buildMetadata({
    title: `${treatment.title} | Homeopathic Treatment`,
    description: treatment.shortDescription,
    path: `/special-treatments/${treatment.slug}`,
    image: treatment.image,
  });
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = SPECIAL_TREATMENTS.find(
    (t) => t.slug === slug && t.hasDetailPage
  );
  if (!treatment) notFound();

  const relatedServices = HEALTHCARE_SERVICES.filter((s) =>
    treatment.relatedServiceSlugs.includes(s.slug)
  );
  const relatedBlogs = BLOG_ARTICLES.filter((b) =>
    treatment.relatedBlogSlugs.includes(b.slug)
  );

  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Special Treatments", path: "/special-treatments" },
              {
                name: treatment.title,
                path: `/special-treatments/${treatment.slug}`,
              },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
                {treatment.eyebrow}
              </span>
              <h1 className="heading-hero mt-4 font-serif text-[#102C46]">
                {treatment.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#24415c] sm:text-lg">
                {treatment.shortDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PillButton
                  href={`/appointment?treatment=${encodeURIComponent(treatment.title)}`}
                  size="lg"
                  showArrow
                >
                  Book Consultation
                </PillButton>
                <PillButton href="/contact" variant="white" size="lg">
                  Contact Clinic
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-video overflow-hidden rounded-[2.25rem] border border-[#dce7df] bg-white shadow-lg">
                <Image
                  src={treatment.image}
                  alt={treatment.title}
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
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <h2 className="heading-sub font-serif text-[#102C46]">
              Understanding Our Approach
            </h2>
            {treatment.overview.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-[#24415c]">
                {para}
              </p>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-[#dce7df] bg-[#F4F7F4] p-6 sm:p-7">
              <h2 className="font-serif text-2xl text-[#102C46]">
                Common Symptoms &amp; Concerns
              </h2>
              <ul className="mt-4 space-y-3">
                {treatment.symptomsAndConcerns.map((item) => (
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
                Consultation &amp; Assessment
              </h2>
              <ul className="mt-4 space-y-3">
                {treatment.consultationApproach.map((item) => (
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

          {treatment.remediesNote && (
            <div className="rounded-[2rem] border border-[#dce7df] bg-white p-6">
              <h2 className="font-serif text-xl text-[#102C46]">
                Individualized Homeopathic Selection
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4f677d]">
                {treatment.remediesNote}
              </p>
            </div>
          )}

          {treatment.faqs.length > 0 && (
            <div className="space-y-4">
              <h2 className="heading-sub font-serif text-[#102C46]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {treatment.faqs.map((faq) => (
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
            </div>
          )}

          <MedicalDisclaimer />

          {(relatedServices.length > 0 || relatedBlogs.length > 0) && (
            <div className="grid gap-6 border-t border-[#dce7df] pt-8 md:grid-cols-2">
              {relatedServices.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl text-[#102C46]">
                    Related Healthcare Services
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {relatedServices.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="flex items-center justify-between rounded-2xl border border-[#dce7df] bg-[#F4F7F4] px-4 py-3 text-sm font-semibold text-[#102C46] hover:bg-[#DCEFE3]"
                      >
                        <span>{s.title}</span>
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
