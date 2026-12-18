import { buildMetadata } from "@/lib/metadata";
import { GALLERY_ITEMS } from "@/content/gallery";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export const metadata = buildMetadata({
  title: "Clinic Gallery | Spectrum Sai Homoeo",
  description:
    "Explore genuine photographs from Spectrum Sai Homoeo Multi-Specialty Clinic—consultation spaces, clinical moments, and documented patient care journeys.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="rounded-b-3xl bg-[#DCEFE3]/55 pb-8 pt-5 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Gallery", path: "/gallery" },
            ]}
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
            Visual Journey
          </span>
          <h1 className="heading-hero mt-4 max-w-3xl font-serif text-[#102C46]">
            Our Clinic Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#24415c] sm:text-lg">
            Moments of care, compassion, and individualized healing across our
            Chennai and Coimbatore clinics.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryLightbox items={GALLERY_ITEMS} showFilters />
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
