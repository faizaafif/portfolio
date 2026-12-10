import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "recruiter";

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-2 border-ink px-4 font-mono text-[15px] font-bold leading-tight no-underline transition-transform duration-100 hover:-translate-y-px active:translate-y-px disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-purple text-white shadow-hard",
  secondary: "bg-paper text-ink shadow-hard",
  recruiter: "bg-recruiter text-ink shadow-hard",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button type="button" className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  className = "",
  children,
  external,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
}) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={buttonClass(variant, className)} {...ext} {...rest}>
      {children}
    </a>
  );
}
