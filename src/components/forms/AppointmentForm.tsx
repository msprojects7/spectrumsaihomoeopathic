"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, Mail, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { CLINIC_LOCATIONS, SITE_CONFIG } from "@/content/site-config";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { HEALTHCARE_SERVICES } from "@/content/services";
import {
  buildAppointmentWhatsAppMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { PillButton } from "@/components/common/Button";

const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{8,16}$/,
      "Please enter a valid 10-digit phone or WhatsApp number."
    ),
  treatment: z
    .string()
    .min(1, "Please select a treatment or health concern."),
  location: z
    .string()
    .min(1, "Please select your preferred clinic location."),
  preferredDate: z
    .string()
    .min(1, "Please choose a preferred consultation date."),
  message: z.string().max(600, "Message must be 600 characters or fewer.").optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const TREATMENT_OPTIONS = [
  ...SPECIAL_TREATMENTS.map((t) => t.title),
  ...HEALTHCARE_SERVICES.map((s) => s.title),
  "General Homeopathic Consultation",
];

export function AppointmentForm({ defaultTreatment = "" }: { defaultTreatment?: string }) {
  const [preparedEnquiry, setPreparedEnquiry] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    summary: AppointmentFormValues;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      treatment: defaultTreatment,
      location: CLINIC_LOCATIONS[0].name,
      preferredDate: "",
      message: "",
    },
  });

  const onSubmit = (data: AppointmentFormValues) => {
    const text = buildAppointmentWhatsAppMessage(data);
    const whatsappUrl = buildWhatsAppUrl(text);
    const mailtoUrl = buildMailtoUrl(
      `Appointment Enquiry: ${data.treatment} (${data.name})`,
      text
    );
    setPreparedEnquiry({ whatsappUrl, mailtoUrl, summary: data });
  };

  return (
    <div className="rounded-2xl border border-[#dce7df] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(16,44,70,0.14)] sm:rounded-[2rem] sm:p-8 lg:p-10">
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#DCEFE3] px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
          Consultation Enquiry
        </span>
        <h2 className="mt-3 font-serif text-2xl text-[#102C46] sm:text-3xl">
          Request Your Appointment
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4f677d]">
          Complete your details below to generate a pre-filled WhatsApp or
          email enquiry directly to our clinic team. Your slot is confirmed once
          our clinic coordinator replies with available timings.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-name"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Patient Name <span className="text-red-600">*</span>
            </label>
            <input
              id="patient-name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ananya Krishnan"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] placeholder:text-[#4f677d]/70 focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="patient-phone"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Phone / WhatsApp Number <span className="text-red-600">*</span>
            </label>
            <input
              id="patient-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] placeholder:text-[#4f677d]/70 focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-email"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="patient-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] placeholder:text-[#4f677d]/70 focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferred-date"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Preferred Date <span className="text-red-600">*</span>
            </label>
            <input
              id="preferred-date"
              type="date"
              min={today}
              {...register("preferredDate")}
              aria-invalid={Boolean(errors.preferredDate)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            />
            {errors.preferredDate && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.preferredDate.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="treatment-select"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Treatment / Health Concern <span className="text-red-600">*</span>
            </label>
            <select
              id="treatment-select"
              {...register("treatment")}
              aria-invalid={Boolean(errors.treatment)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            >
              <option value="">Select treatment or service</option>
              {TREATMENT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.treatment && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.treatment.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="clinic-location"
              className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
            >
              Preferred Clinic Location <span className="text-red-600">*</span>
            </label>
            <select
              id="clinic-location"
              {...register("location")}
              aria-invalid={Boolean(errors.location)}
              className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
            >
              {CLINIC_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
            {errors.location && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.location.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="patient-message"
            className="mb-1.5 block font-display text-sm font-semibold text-[#102C46]"
          >
            Additional Notes (Optional)
          </label>
          <textarea
            id="patient-message"
            rows={3}
            placeholder="Share preferred morning/evening slot or brief symptoms..."
            {...register("message")}
            className="w-full rounded-xl border border-[#dce7df] bg-[#F4F7F4] px-3.5 py-2.5 text-sm text-[#102C46] placeholder:text-[#4f677d]/70 focus:border-[#102C46] focus:bg-white focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3"
          />
          {errors.message && (
            <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <PillButton
            type="submit"
            size="md"
            showArrow
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Prepare Appointment Enquiry
          </PillButton>
        </div>
      </form>

      {preparedEnquiry && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-3xl border border-[#A7C9A9] bg-[#DCEFE3]/60 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#4f7d58]"
              aria-hidden="true"
            />
            <div className="flex-1">
              <h3 className="font-serif text-xl text-[#102C46]">
                Enquiry Ready to Send
              </h3>
              <p className="mt-1 text-sm text-[#24415c]">
                Your appointment enquiry for{" "}
                <strong>{preparedEnquiry.summary.treatment}</strong> at{" "}
                <strong>{preparedEnquiry.summary.location}</strong> is ready.
                Choose how you would like to send it to our clinic team:
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={preparedEnquiry.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#102C46] px-5 py-2.5 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#193d5f]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={preparedEnquiry.mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-[#102C46]/30 bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.primaryPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#102C46]/30 bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:bg-[#F4F7F4]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.primaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
