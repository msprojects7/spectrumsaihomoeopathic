import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";
import { FadeIn } from "@/components/common/FadeIn";

const FEATURED_SLUGS = [
  "autism-adhd",
  "scalp-psoriasis",
  "pcod-thyroid",
  "hair-fall",
  "gall-stone",
  "adenosis",
];

export function TreatmentsSection() {
  const featured = SPECIAL_TREATMENTS.filter((t) =>
    FEATURED_SLUGS.includes(t.slug)
  );

  return (
    <section className="rounded-[2.5rem] bg-[#F4F7F4] py-16 sm:rounded-[3.25rem] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Special Treatments"
            title="Focused Care for Complex & Chronic Concerns"
            description="Individualized homeopathic care plans tailored to your constitution, medical history, and daily lifestyle."
          />
          <PillButton href="/special-treatments" variant="outline" showArrow>
            View All Special Treatments
          </PillButton>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((treatment, idx) => (
            <FadeIn key={treatment.slug} delay={idx * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(16,44,70,0.18)] sm:rounded-[2rem]">
                <div className="relative aspect-video w-full overflow-hidden bg-[#DCEFE3]/40">
                  <Image
                    src={treatment.image}
                    alt={treatment.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-semibold text-[#102C46] shadow-sm">
                    {treatment.eyebrow}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <h3 className="font-serif text-xl text-[#102C46] sm:text-2xl">
                    {treatment.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#4f677d] sm:mt-2.5 sm:text-sm">
                    {treatment.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#dce7df] pt-4">
                    <Link
                      href={`/special-treatments/${treatment.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:text-[#4f7d58]"
                    >
                      <span>Explore {treatment.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/appointment?treatment=${encodeURIComponent(treatment.title)}`}
                      aria-label={`Book consultation for ${treatment.title}`}
                      className="shrink-0 rounded-full bg-[#DCEFE3] px-3.5 py-1.5 font-display text-xs font-semibold text-[#102C46] transition-colors hover:bg-[#A7C9A9]/60"
                    >
                      Consult
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
