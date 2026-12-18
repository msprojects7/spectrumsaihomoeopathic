import { CLINIC_LOCATIONS, SITE_CONFIG } from "@/content/site-config";
import { DOCTORS } from "@/content/doctors";
import { BlogArticle } from "@/types";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/logo/logo.png`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.primaryPhone,
    medicalSpecialty: "Homeopathy",
    sameAs: [SITE_CONFIG.social.facebook, SITE_CONFIG.social.instagram],
    department: CLINIC_LOCATIONS.map((loc) => ({
      "@type": "MedicalClinic",
      name: loc.name,
      telephone: loc.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.addressLines[0],
        addressLocality: loc.city,
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      openingHours: "Mo-Su 09:00-14:00, 17:00-21:30",
    })),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  };
}

export function getDoctorsSchema() {
  return DOCTORS.map((doc) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${doc.name}, ${doc.credentials}`,
    jobTitle: doc.role,
    telephone: doc.phone,
    image: `${SITE_CONFIG.url}${doc.image}`,
    worksFor: {
      "@type": "MedicalClinic",
      name: SITE_CONFIG.name,
    },
  }));
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getArticleSchema(article: BlogArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_CONFIG.url}${article.featuredImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/images/logo/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/blog/${article.slug}`,
    },
  };
}
