import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#DCEFE3] px-3 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#102C46] sm:mb-3 sm:gap-2 sm:px-3.5 sm:py-1 sm:text-xs">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#4f7d58]"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2 className={cn("heading-section font-serif text-[#102C46]", titleClassName)}>{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-2.5 text-sm leading-relaxed text-[#4f677d] sm:mt-3.5 sm:text-base",
            align === "center" && "!text-center"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
