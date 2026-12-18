import { PillButton } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-flex rounded-full bg-[#DCEFE3] px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
          Page Not Found
        </span>
        <h1 className="heading-hero mt-5 font-serif text-[#102C46]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4f677d]">
          The page you are looking for may have moved or is no longer available.
          Explore our treatments, services, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PillButton href="/" size="lg" showArrow>
            Return Home
          </PillButton>
          <PillButton href="/appointment" variant="outline" size="lg">
            Book Appointment
          </PillButton>
        </div>
      </div>
    </section>
  );
}
