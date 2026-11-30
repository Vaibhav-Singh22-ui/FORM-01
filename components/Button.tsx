import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "dark";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#FB4616] text-white border border-[#FB4616] hover:bg-[#E03A0E] hover:border-[#E03A0E] active:translate-y-px shadow-[0_1px_2px_rgba(23,23,23,0.08)]",
  secondary:
    "bg-[#FFFFFF] text-[#171717] border border-[#E5E2DC] hover:border-[#171717] hover:bg-[#F7F6F2] active:translate-y-px",
  outline:
    "bg-transparent text-[#171717] border border-[#171717]/25 hover:border-[#171717] hover:bg-[#FFFFFF] active:translate-y-px",
  dark:
    "bg-[#171717] text-white border border-[#171717] hover:bg-[#2C2C2A] active:translate-y-px",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[48px] px-6 py-3 text-[15px]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const combined = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined} {...props}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
