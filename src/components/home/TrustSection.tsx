import { SITE_CONFIG } from "@/content/site-config";

export function TrustSection() {
  return (
    <section aria-label="Clinic Experience Highlights" className="py-3 sm:py-6">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#dce7df] bg-[#DCEFE3]/55 px-2.5 py-3.5 sm:rounded-3xl sm:px-8 sm:py-5">
          <div className="grid grid-cols-[1fr_0.85fr_1.45fr] gap-1.5 divide-x divide-[#A7C9A9]/50 sm:grid-cols-3 sm:gap-6">
            {SITE_CONFIG.stats.map((stat) => {
              const [mainLabel, subLabel] = stat.label.split(" • ");
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center px-1 text-center sm:px-2"
                >
                  <span className="font-serif text-xl text-[#102C46] sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 font-display text-[clamp(0.48rem,2vw,0.75rem)] font-semibold uppercase leading-tight tracking-normal text-[#24415c] sm:mt-1 sm:text-xs sm:tracking-wider">
                    <span className="block whitespace-nowrap">{mainLabel}</span>
                    {subLabel && (
                      <span className="block whitespace-nowrap">
                        {subLabel}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
