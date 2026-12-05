import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Field({ label, hint, id, className, ...rest }: ComponentProps<"input"> & { label: string; hint?: string; id: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-display text-lg font-extrabold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-base text-muted">
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={cn("mt-2 block min-h-14 w-full rounded-2xl border-2 border-line bg-surface px-4 text-lg outline-none focus:border-orange")}
        {...rest}
      />
    </div>
  );
}

export function FormMessage({ error, message }: { error?: string; message?: string }) {
  if (!error && !message) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={cn(
        "rounded-2xl border-2 px-4 py-3 text-base",
        error ? "border-[#F3C4C4] bg-[#FDEEEE] text-[#8A1C1C]" : "border-green bg-green-soft text-green-deep",
      )}
    >
      {error ?? message}
    </p>
  );
}
