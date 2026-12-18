import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";

export function MedicalDisclaimer({ extraNote }: { extraNote?: string }) {
  return (
    <div className="rounded-2xl border border-[#dce7df] bg-[#F4F7F4] p-4 sm:rounded-3xl sm:p-6">
      <div className="flex items-start gap-2.5 sm:gap-3">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCEFE3] text-[#102C46] sm:h-8 sm:w-8">
          <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </span>
        <div className="space-y-1 text-xs leading-relaxed text-[#24415c] sm:space-y-1.5 sm:text-sm">
          <p className="font-display font-semibold text-[#102C46]">
            Responsible Medical Care Note
          </p>
          <p>{extraNote ?? SITE_CONFIG.medicalDisclaimer}</p>
        </div>
      </div>
    </div>
  );
}
