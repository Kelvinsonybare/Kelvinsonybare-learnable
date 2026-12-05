import { Sunny } from "./Sunny";
import { cn } from "@/lib/utils";

/** LearnAble logo: Sunny + rounded wordmark. "Able" is set in deep green. */
export function Logo({ className, size = "md", markOnly }: { className?: string; size?: "sm" | "md" | "lg"; markOnly?: boolean }) {
  const mark = { sm: "size-8", md: "size-10", lg: "size-16" }[size];
  const text = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" }[size];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Sunny className={cn(mark, "shrink-0")} />
      {!markOnly && (
        <span className={cn("font-display font-black tracking-tight", text)}>
          Learn<span className="text-green-deep">Able</span>
        </span>
      )}
    </span>
  );
}
