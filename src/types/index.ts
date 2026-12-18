export interface ClinicLocation {
  id: "chennai" | "coimbatore";
  name: string;
  city: string;
  addressLines: string[];
  fullAddress: string;
  phone: string;
  doctorInCharge: string;
  hours: string;
  mapsUrl: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  image: string;
  phone: string;
  shortBio: string;
  fullBio: string;
  skills: string[];
}

export interface SpecialTreatment {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  image: string;
  benefits: string[];
  overview: string[];
  symptomsAndConcerns: string[];
  consultationApproach: string[];
  remediesNote?: string;
  relatedServiceSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { question: string; answer: string }[];
  hasDetailPage: boolean;
}

export interface HealthcareService {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  iconName: string;
  overview: string[];
  keyFocusAreas: string[];
  consultationProcess: string[];
  medicalNote: string;
  relatedTreatmentSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  featuredImage: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: string;
  reviewer: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedSlugs: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "Clinic" | "Care & Moments" | "Before & After";
}

export interface Testimonial {
  id: string;
  patientName: string;
  condition: string;
  quote: string;
  image: string;
}
