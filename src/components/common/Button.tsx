import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "sage" | "outline" | "white";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: never;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#102C46] text-white hover:bg-[#193d5f] shadow-[0_8px_24px_-8px_rgba(16,44,70,0.45)]",
  secondary:
    "bg-[#DCEFE3] text-[#102C46] hover:bg-[#cbe6d5]",
  sage: "bg-[#DCEFE3] text-[#102C46] hover:bg-[#cbe6d5]",
  white:
    "bg-white text-[#102C46] hover:bg-[#F4F7F4] shadow-[0_8px_24px_-10px_rgba(16,44,70,0.2)]",
  outline:
    "border border-[#102C46]/30 bg-transparent text-[#102C46] hover:border-[#102C46] hover:bg-[#DCEFE3]/40",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm",
  md: "px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm",
  lg: "px-5 py-2.5 text-xs sm:px-7 sm:py-3.5 sm:text-sm",
};

const baseClass =
  "group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-display font-semibold tracking-tight transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46] disabled:pointer-events-none disabled:opacity-50 sm:gap-2";

export function PillButton(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    size = "md",
    showArrow = false,
    className,
    children,
  } = props;

  const classes = cn(baseClass, variantStyles[variant], sizeStyles[size], className);

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    showArrow: _a,
    className: _c,
    children: _ch,
    ...rest
  } = props as NativeButtonProps;
  void _v;
  void _s;
  void _a;
  void _c;
  void _ch;

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
