import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { activities, getActivity } from "@/content/activities";
import { CATEGORIES, CATEGORY_INFO } from "@/content/types";
import { getActiveChild, getProgress, getRewards } from "@/lib/data";
import { badgeById, suggestNext } from "@/lib/progress";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { ChildShell } from "@/components/learn/ChildShell";
import { ActivityCard } from "@/components/learn/ActivityCard";
import { Sunny } from "@/components/brand/Sunny";
import { Pic } from "@/components/ui/Pic";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { buttonClass } from "@/components/ui/Button";

export const metadata: Metadata = { title: "My learning" };
export const dynamic = "force-dynamic";

export default async function LearnHome() {
  if (!isSupabaseConfigured) return <main className="px-4 py-16"><SetupNotice /></main>;
  const child = await getActiveChild();
  if (!child) redirect("/parent/dashboard");
  const [rows, rewards] = await Promise.all([getProgress(child.id), getRewards(child.id)]);
  const stars = new Map(rows.map((r) => [r.activity_id, r.best_stars]));
  const done = rows.filter((r) => r.completed).length;
  const next = suggestNext(child.learning_level, child.assigned_activity_ids, rows, 3);
  const continueWith = getActivity(next[0]) ?? activities[0];

  return (
    <ChildShell child={child}>
      <section aria-labelledby="hello" className="flex flex-col items-center gap-4 rounded-[var(--radius-xl2)] bg-surface p-6 text-center shadow-[var(--shadow-soft)] sm:flex-row sm:text-left">
        <Sunny mood="happy" className="size-28 shrink-0" />
        <div className="flex-1">
          <h1 id="hello" className="text-4xl font-black">Hi, {child.display_name}!</h1>
          <p className="mt-1 text-xl">Ready to learn something today?</p>
        </div>
        <Link href={`/activity/${continueWith.id}`} className={buttonClass("primary", "min-h-16 px-8 text-xl")}>
          <Pic emoji={continueWith.icon} /> Continue learning
        </Link>
      </section>

      <section aria-labelledby="journey" className="mt-8">
        <h2 id="journey" className="sr-only">My journey</h2>
        <div className="flex items-center justify-between font-display text-lg font-extrabold"><span>My learning journey</span><span>{done} of {activities.length}</span></div>
        <div className="mt-2 h-5 overflow-hidden rounded-full bg-surface shadow-inner" role="progressbar" aria-label="Activities finished" aria-valuemin={0} aria-valuemax={activities.length} aria-valuenow={done}>
          <div className="h-full rounded-full bg-green" style={{ width: `${Math.max((done / activities.length) * 100, 3)}%` }} />
        </div>
      </section>

      <section aria-labelledby="today" className="mt-10">
        <h2 id="today" className="text-3xl font-black">Today's practice</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {next.map((id) => { const a = getActivity(id); return a ? <li key={id}><ActivityCard activity={a} stars={stars.get(id)} /></li> : null; })}
        </ul>
      </section>

      <section aria-labelledby="explore" className="mt-10">
        <h2 id="explore" className="text-3xl font-black">Explore</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4">
          {CATEGORIES.map((c) => {
            const info = CATEGORY_INFO[c];
            const total = activities.filter((a) => a.category === c).length;
            const finished = rows.filter((r) => r.completed && getActivity(r.activity_id)?.category === c).length;
            return (
              <li key={c}>
                <Link href={`/learn/${c}`} className={`flex min-h-40 flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-4 border-transparent p-4 text-center shadow-[var(--shadow-press)] hover:border-orange active:translate-y-0.5 ${info.tint}`}>
                  <Pic emoji={info.icon} className="text-6xl" />
                  <span className="font-display text-xl font-black">{info.name}</span>
                  <span className="text-base text-muted">{finished} of {total} done</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="badges" className="mt-10">
        <h2 id="badges" className="text-3xl font-black">My badges</h2>
        {rewards.length === 0 ? (
          <p className="mt-3 text-lg">Finish an activity to get your first badge! 🌱</p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {rewards.map((r) => { const b = badgeById(r.reward_type); return b ? (
              <li key={r.reward_type} className="flex items-center gap-2 rounded-full bg-sun-soft px-4 py-2 text-lg font-semibold"><Pic emoji={b.icon} className="text-2xl" /> {b.name}</li>
            ) : null; })}
          </ul>
        )}
      </section>
    </ChildShell>
  );
}
