import { buildMetadata } from "@/lib/metadata";
import { getDoctorsSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustSection } from "@/components/home/TrustSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { LocationsSection } from "@/components/home/LocationsSection";

export const metadata = buildMetadata({
  title:
    "Spectrum Sai Homoeo | Trusted Homeopathy Clinic in Chennai & Coimbatore",
  description:
    "Personalized, holistic homeopathic care at Spectrum Sai Homoeo Multi-Specialty Clinic in Sithalapakkam (near Medavakkam, Chennai) and Sivanandhapuram (Coimbatore). Led by Dr. D. Gopinath, BHMS & Dr. Sujatha Gopinath, BHMS.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={getDoctorsSchema()} />
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <TreatmentsSection />
      <ServicesSection />
      <WhyChooseSection />
      <DoctorsSection />
      <GalleryPreview />
      <TestimonialsSection />
      <BlogPreview />
      <AppointmentCTA />
      <LocationsSection />
    </>
  );
}
