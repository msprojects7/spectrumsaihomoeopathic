import { SITE_CONFIG } from "@/content/site-config";

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = customMessage ?? SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildAppointmentWhatsAppMessage(params: {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  location: string;
  preferredDate: string;
  message?: string;
}): string {
  const lines = [
    "Hello Spectrum Sai Homoeo,",
    "I would like to enquire about an appointment.",
    "",
    `Patient Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Email: ${params.email}`,
    `Treatment / Concern: ${params.treatment}`,
    `Preferred Clinic: ${params.location}`,
    `Preferred Date: ${params.preferredDate}`,
  ];
  if (params.message?.trim()) {
    lines.push(`Additional Notes: ${params.message.trim()}`);
  }
  lines.push("", "Please share available consultation slots.");
  return lines.join("\n");
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
