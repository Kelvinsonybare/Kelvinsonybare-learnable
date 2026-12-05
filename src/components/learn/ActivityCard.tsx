import Link from "next/link";
import type { Activity } from "@/content/types";
import { CATEGORY_INFO } from "@/content/types";
import { Pic } from "@/components/ui/Pic";
import { cn } from "@/lib/utils";

export function ActivityCard({ activity, stars, from }: { activity: Activity; stars?: number; from?: string }) {
  return (
    <Link
      href={`/activity/${activity.id}${from ? `?from=${from}` : ""}`}
      className={cn("flex min-h-32 flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-4 border-transparent p-4 text-center shadow-[var(--shadow-press)] transition-transform hover:border-orange active:translate-y-0.5", CATEGORY_INFO[activity.category].tint)}
    >
      <Pic emoji={activity.icon} className="text-5xl" />
      <span className="font-display text-lg font-extrabold leading-tight">{activity.title}</span>
      {stars ? (
        <span aria-label={`${stars} of 3 stars`} className="text-lg"><span className="pic">{"⭐".repeat(stars)}</span><span className="pic opacity-20">{"⭐".repeat(3 - stars)}</span></span>
      ) : (
        <span className="text-sm text-muted">New</span>
      )}
    </Link>
  );
}
