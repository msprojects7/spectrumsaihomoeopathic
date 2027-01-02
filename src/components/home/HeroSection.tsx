import { ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";
import { PillButton } from "@/components/common/Button";
import { HeroImageSlider } from "@/components/home/HeroImageSlider";
import { AnniversaryBadge } from "@/components/home/AnniversaryBadge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-10 pt-5 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      {/* Subtle Organic Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 239, 227, 0.75) 0%, rgba(220, 239, 227, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244, 247, 244, 0.9) 0%, rgba(244, 247, 244, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-5">
          {/* Block 1: Eyebrow + Headline */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
            <div className="flex flex-col-reverse items-center gap-2 lg:flex-row lg:flex-wrap lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEFE3] px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#4f7d58] sm:h-2 sm:w-2"
                  aria-hidden="true"
                />
                Chennai &amp; Coimbatore • Homeopathy
              </span>
              <AnniversaryBadge />
            </div>

            <h1 className="mt-3 font-serif text-[clamp(1.25rem,5.2vw,1.75rem)] leading-[1.18] text-[#102C46] sm:mt-5 sm:text-4xl lg:text-[3.35rem] lg:leading-[1.14]">
              Permanent Cure,{" "}
              <span className="italic text-[#4f7d58]">
                Heals Naturally
                <br className="sm:hidden" /> With No Side Effects.
              </span>
            </h1>
          </div>

          {/* Block 2: Hero Image (2nd on mobile, right column on desktop) */}
          <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block sm:absolute sm:-bottom-4 sm:-left-4 sm:right-6 sm:top-6 sm:rounded-[2.5rem] sm:rounded-tr-[5.5rem] sm:bg-[#DCEFE3]"
              />
              <HeroImageSlider />

              {/* Floating Trust Info Card */}
              <div className="relative z-20 mt-3 rounded-2xl border border-[#dce7df] bg-white/95 p-3.5 shadow-[0_16px_40px_-14px_rgba(16,44,70,0.2)] backdrop-blur-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs sm:rounded-3xl sm:p-5">
                <p className="font-display text-[10px] font-semibold uppercase tracking-wider text-[#4f7d58] !text-left sm:text-xs">
                  Trusted Family Care
                </p>
                <p className="mt-0.5 font-serif text-base text-[#102C46] !text-left sm:mt-1 sm:text-lg">
                  50,000+ Patients Guided Gently
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4f677d] !text-left sm:mt-1">
                  Led by Dr.&nbsp;Sujatha&nbsp;Gopinath, BHMS &amp;
                  Dr.&nbsp;D.&nbsp;Gopinath, BHMS in Chennai and Coimbatore.
                </p>
              </div>
            </div>
          </div>

          {/* Block 3: Description (desktop) + CTAs + 3 Highlight Badges */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="hidden max-w-xl text-sm leading-relaxed text-[#4f677d] sm:text-base lg:block">
              Discover personalized homeopathic care at Spectrum Sai Homoeo,
              where compassionate consultations and individual attention are at
              the heart of every patient journey.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 lg:mt-6">
              <PillButton href="/appointment" size="lg" showArrow>
                Book Appointment
              </PillButton>
              <PillButton href="/special-treatments" variant="outline" size="lg">
                Explore Treatments
              </PillButton>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#dce7df] pt-4 sm:mt-7 sm:gap-3 sm:pt-6">
              <div className="flex flex-col items-center gap-1.5 text-center text-[11px] font-medium leading-tight text-[#24415c] sm:flex-row sm:text-left sm:text-sm">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCEFE3] text-[#102C46] sm:h-8 sm:w-8">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block whitespace-nowrap text-[clamp(0.56rem,2.4vw,0.875rem)]">
                    45+ Years of Legacy
                  </span>
                  <span className="block whitespace-nowrap text-[clamp(0.54rem,2.3vw,0.75rem)]">
                    2nd Generation Doctors
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center text-[11px] font-medium leading-tight text-[#24415c] sm:flex-row sm:text-left sm:text-sm">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCEFE3] text-[#102C46] sm:h-8 sm:w-8">
                  <HeartHandshake className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span>Whole-Person Care</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center text-[11px] font-medium leading-tight text-[#24415c] sm:flex-row sm:text-left sm:text-sm">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCEFE3] text-[#102C46] sm:h-8 sm:w-8">
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span>All-Age Consultations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
