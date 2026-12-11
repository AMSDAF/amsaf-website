import Link from "next/link";
import type { LinkContent } from "@/types/content";

const variantStyles = {
  contact:
    "gap-2 bg-accent px-[18px] text-on-accent hover:bg-accent-hover active:bg-accent-active",
  primary:
    "border border-inverse bg-inverse px-4 text-on-inverse hover:border-inverse-hover hover:bg-inverse-hover active:border-inverse-active active:bg-inverse-active",
  "accent-primary":
    "border border-transparent bg-[color-mix(in_srgb,var(--color-accent)_92%,black)] px-4 text-white hover:bg-[color-mix(in_srgb,var(--color-accent)_94%,black)] active:bg-[color-mix(in_srgb,var(--color-accent)_84%,black)]",
  secondary:
    "border border-border-strong px-4 text-content hover:bg-surface-muted active:border-content-muted active:bg-surface-muted",
};

export type ActionVariant = keyof typeof variantStyles;

export function ActionLink({
  "aria-label": ariaLabel,
  external,
  href,
  label,
  variant = "primary",
}: LinkContent & { "aria-label"?: string; variant?: ActionVariant }) {
  return (
    <Link
      aria-label={ariaLabel}
      className={`action-target justify-center text-center transition-[color,background-color,border-color] duration-150 ease-[ease] ${variantStyles[variant]}`}
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {variant === "contact" && (
        <svg
          aria-hidden="true"
          focusable="false"
          className="size-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      )}
      {label}
      {external && (
        <>
          <span className="sr-only"> (abre em nova aba)</span>
          <svg
            aria-hidden="true"
            focusable="false"
            className="ml-2 size-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </>
      )}
    </Link>
  );
}
