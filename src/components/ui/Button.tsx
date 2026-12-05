import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "quiet" | "danger";
const base =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 font-display text-lg font-extrabold transition-transform duration-150 active:translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "bg-orange text-ink shadow-[var(--shadow-press)] hover:brightness-105",
  secondary: "bg-surface text-ink border-2 border-line shadow-[var(--shadow-soft)] hover:border-ink/30",
  quiet: "text-orange-deep underline-offset-4 hover:underline px-2",
  danger: "bg-surface text-[#9B1C1C] border-2 border-[#F3C4C4] hover:bg-[#FDEEEE]",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({ variant = "primary", className, ...rest }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...rest} />;
}

export function ButtonLink({ href, variant = "primary", className, children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
