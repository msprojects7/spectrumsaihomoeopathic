import { buildMetadata } from "@/lib/metadata";
import { BLOG_ARTICLES } from "@/content/blog";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { BlogListingClient } from "@/components/blog/BlogListingClient";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export const metadata = buildMetadata({
  title: "Health Blog & Homeopathy Insights | Spectrum Sai Homoeo",
  description:
    "Read doctor-reviewed homeopathy articles from Spectrum Sai Homoeo covering hair fall, postpartum hair loss, knee joint pain, and childhood asthma.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
            Clinic Journal
          </span>
          <h1 className="heading-hero mt-4 max-w-3xl font-serif text-[#102C46]">
            Homeopathy Blog: Treatment Tips &amp; Clinical Insights
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#24415c] sm:text-lg">
            Evidence-conscious patient guides on hair care, joint mobility, and
            respiratory wellness from our doctors in Chennai and Coimbatore.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient articles={BLOG_ARTICLES} />
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
