import { GALLERY_ITEMS } from "@/content/gallery";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";

export function GalleryPreview() {
  const previewItems = GALLERY_ITEMS.slice(0, 5);

  return (
    <section className="rounded-[2.5rem] bg-[#F4F7F4] py-16 sm:rounded-[3.25rem] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Clinic Gallery"
            title="Moments of Care, Compassion & Healing"
            description="Step inside Spectrum Sai Homoeo—our consultation spaces, clinical care moments, and documented patient journeys."
          />
          <PillButton href="/gallery" variant="outline" showArrow>
            Explore Full Gallery
          </PillButton>
        </div>

        <div className="mt-10">
          <GalleryLightbox items={previewItems} asymmetric />
        </div>
      </div>
    </section>
  );
}
