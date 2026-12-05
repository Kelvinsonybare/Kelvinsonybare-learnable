import { cn } from "@/lib/utils";

/** A picture drawn with the colour emoji font. `label` gives it an accessible name. */
export function Pic({ emoji, label, className }: { emoji: string; label?: string; className?: string }) {
  return (
    <span className={cn("pic inline-block select-none", className)} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {emoji}
    </span>
  );
}
