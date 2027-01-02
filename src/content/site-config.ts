import { ClinicLocation, Testimonial } from "@/types";

export const SITE_CONFIG = {
  name: "Spectrum Sai Homoeo Multi-Specialty Clinic",
  shortName: "Spectrum Sai Homoeo",
  url: "https://www.spectrumsaihomoeopathic.com",
  email: "saihomoeopathic@gmail.com",
  primaryPhone: "+91 99625 55605",
  secondaryPhone: "+91 99625 55604",
  whatsappNumber: "919962555605",
  defaultWhatsappMessage:
    "Hello Spectrum Sai Homoeo, I would like to enquire about an appointment. Please share the available consultation details.",
  openingHours: {
    morning: "9:00 AM – 2:00 PM",
    evening: "5:00 PM – 9:30 PM",
    summary: "9:00 AM – 2:00 PM & 5:00 PM – 9:30 PM",
    note: "Please call ahead to confirm evening closing times (9:00 PM – 9:30 PM) before visiting.",
  },
  stats: [
    { value: "50K+", label: "Happy Patients" },
    { value: "60+", label: "Specialists" },
    { value: "45+", label: "Years of Legacy • 2nd Generation Doctors" },
  ],
  social: {
    facebook: "https://www.facebook.com/spectrumsaihomoeo/",
    instagram: "https://www.instagram.com/spectrumsaihomoeoclinic/",
  },
  medicalDisclaimer:
    "Homeopathic care at Spectrum Sai Homoeo is individualized following a personal consultation. Individual results vary. Please continue any prescribed conventional medications—including asthma inhalers, diabetes, or blood pressure medicines—unless advised otherwise by your treating physician.",
} as const;

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: "chennai",
    name: "Chennai Clinic — Sithalapakkam",
    city: "Chennai",
    addressLines: [
      "Sithalapakkam, Opp. KVB Bank",
      "Chennai – 600131, Tamil Nadu",
    ],
    fullAddress: "Sithalapakkam, Opp. KVB Bank, Chennai – 600131, Tamil Nadu",
    phone: "+91 99625 55604",
    doctorInCharge: "Dr. Sujatha Gopinath, BHMS",
    hours: "9:00 AM – 2:00 PM & 5:00 PM – 9:30 PM",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Spectrum+Sai+Homoeopathic+Multi+Specialty+Clinic+Sithalapakkam+Chennai+600131",
  },
  {
    id: "coimbatore",
    name: "Coimbatore Clinic — Sivanandhapuram",
    city: "Coimbatore",
    addressLines: [
      "59/3, Sathy Road, Sivanandhapuram",
      "Coimbatore – 641035, Tamil Nadu",
    ],
    fullAddress:
      "59/3, Sathy Road, Sivanandhapuram, Coimbatore – 641035, Tamil Nadu",
    phone: "+91 99625 55605",
    doctorInCharge: "Dr. D. Gopinath, BHMS",
    hours: "9:00 AM – 2:00 PM & 5:00 PM – 9:30 PM",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=59%2F3+Sathy+Road+Sivanandhapuram+Coimbatore+641035",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "sathish",
    patientName: "Sathish",
    condition: "Hair Loss & Dandruff Care",
    quote:
      "I had severe hair loss due to dandruff from childhood. With consistent treatment at Spectrum Sai Homoeo, I have recovered from my complaints. Thank you, ma'am.",
    image: "/images/testimonials/sathis.jpeg",
  },
  {
    id: "meera",
    patientName: "Meera",
    condition: "Scalp Psoriasis Care",
    quote:
      "I was dealing with persistent scalp psoriasis, and nothing seemed to work. Dr. Sujatha's homeopathic treatment brought immense relief, and my scalp health has improved dramatically.",
    image: "/images/testimonials/meera.jpeg",
  },
  {
    id: "jayashree",
    patientName: "Jayashree P",
    condition: "Thyroid & Hair Fall Care",
    quote:
      "I took treatment here for both thyroid concerns and hair fall. I am very happy and satisfied with the personalized care and improvement I experienced.",
    image: "/images/testimonials/jayasree.jpeg",
  },
];
