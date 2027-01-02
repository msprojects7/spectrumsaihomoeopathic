import { CLINIC_LOCATIONS, SITE_CONFIG } from "@/content/site-config";

export function getClinicWhatsAppNumber(locationName?: string): string {
  if (!locationName) return SITE_CONFIG.whatsappNumber;
  const match = CLINIC_LOCATIONS.find(
    (loc) =>
      loc.name === locationName ||
      loc.city.toLowerCase() === locationName.toLowerCase()
  );
  if (!match) return SITE_CONFIG.whatsappNumber;
  return match.phone.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(
  customMessage?: string,
  phoneNumber?: string
): string {
  const text = customMessage ?? SITE_CONFIG.defaultWhatsappMessage;
  const targetNumber = phoneNumber || SITE_CONFIG.whatsappNumber;
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
}

export function buildAppointmentWhatsAppMessage(params: {
  name: string;
  email?: string;
  phone: string;
  treatment: string;
  location: string;
  preferredDate: string;
  message?: string;
}): string {
  const matchedClinic = CLINIC_LOCATIONS.find(
    (loc) =>
      loc.name === params.location ||
      loc.city.toLowerCase() === params.location.toLowerCase()
  );

  const lines = [
    "Hello Spectrum Sai Homoeo,",
    "I would like to enquire about an appointment.",
    "",
    `Patient Name: ${params.name}`,
    `Phone: ${params.phone}`,
    ...(params.email?.trim() ? [`Email: ${params.email.trim()}`] : []),
    `Treatment / Concern: ${params.treatment}`,
    `Preferred Clinic: ${params.location}`,
    ...(matchedClinic
      ? [`Consulting Doctor: ${matchedClinic.doctorInCharge}`]
      : []),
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
