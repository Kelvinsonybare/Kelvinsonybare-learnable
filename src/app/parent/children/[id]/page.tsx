import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { activities, getActivity } from "@/content/activities";
import { avatarPic } from "@/content/avatars";
import { CATEGORY_INFO } from "@/content/types";
import { getChild, getProgress, getRewards } from "@/lib/data";
import { badgeById, summariseSkills } from "@/lib/progress";
import { deleteChild, startLearning } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { Pic } from "@/components/ui/Pic";
import { SettingsForm } from "./SettingsForm";

export const metadata: Metadata = { title: "Progress & settings" };

const pct = (n: number) => `${Math.round(n * 100)}%`;
const mins = (s: number) => (s < 60 ? "under a minute" : `${Math.round(s / 60)} min`);

export default async function ChildPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ confirm?: string }> }) {
  const { id } = await params;
  const { confirm } = await searchParams;
  const child = await getChild(id);
  if (!child) notFound();
  const [rows, rewards] = await Promise.all([getProgress(child.id), getRewards(child.id)]);
  const done = rows.filter((r) => r.completed);
  const skills = summariseSkills(rows);
  const recent = [...done].sort((a, b) => (b.last_completed_at ?? "").localeCompare(a.last_completed_at ?? "")).slice(0, 8);
  const totalSeconds = rows.reduce((s, r) => s + r.seconds_spent, 0);

  return (
    <div className="space-y-10">
      <Link href="/parent/dashboard" className="text-base font-semibold text-orange-deep underline underline-offset-4">← All children</Link>
      <header className="flex flex-wrap items-center gap-4">
        <span className="grid size-20 place-items-center rounded-full bg-orange-soft text-5xl"><Pic emoji={avatarPic(child.avatar)} /></span>
        <div className="flex-1">
          <h1 className="text-3xl font-black md:text-4xl">{child.display_name}'s learning</h1>
          <p className="text-muted">{done.length} of {activities.length} activities finished · about {mins(totalSeconds)} of practice</p>
        </div>
        <form action={startLearning.bind(null, child.id)}><Button type="submit">Start learning</Button></form>
      </header>

      <section aria-labelledby="skills" className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
        <h2 id="skills" className="text-2xl font-black">Skills practised</h2>
        <p className="text-base text-muted">A guide to where practice is going well. This is not an assessment or a diagnosis.</p>
        {skills.length === 0 ? (
          <p className="mt-4">No activities finished yet. Once {child.display_name} plays, you'll see their skills here.</p>
        ) : (
          <ul className="mt-4 divide-y-2 divide-line">
            {skills.map((s) => (
              <li key={s.skill} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="flex items-center gap-2"><Pic emoji={CATEGORY_INFO[s.category].icon} /> <span className="font-semibold">{s.skill}</span></span>
                {s.needsPractice ? (
                  <span className="rounded-full bg-sun-soft px-3 py-1 text-base">🌱 Needs more practice with {s.skill.toLowerCase()}</span>
                ) : (
                  <span className="rounded-full bg-green-soft px-3 py-1 text-base text-green-deep">✓ Going well · {pct(s.accuracy)} right</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="recent" className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
        <h2 id="recent" className="text-2xl font-black">Finished activities</h2>
        {recent.length === 0 ? <p className="mt-3">Nothing finished yet.</p> : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-base">
              <thead className="text-sm text-muted"><tr><th className="py-2 pr-3 font-semibold">Activity</th><th className="py-2 pr-3 font-semibold">Stars</th><th className="py-2 pr-3 font-semibold">Right answers</th><th className="py-2 pr-3 font-semibold">Tries</th><th className="py-2 font-semibold">Played</th></tr></thead>
              <tbody className="divide-y-2 divide-line">
                {recent.map((r) => {
                  const a = getActivity(r.activity_id);
                  return (
                    <tr key={r.activity_id}>
                      <td className="py-3 pr-3"><Pic emoji={a?.icon ?? "📘"} /> {a?.title ?? r.activity_id}</td>
                      <td className="py-3 pr-3"><span aria-label={`${r.best_stars} of 3 stars`}>{"⭐".repeat(r.best_stars)}<span className="opacity-25">{"⭐".repeat(3 - r.best_stars)}</span></span></td>
                      <td className="py-3 pr-3">{r.correct_answers} of {r.total_questions}</td>
                      <td className="py-3 pr-3">{r.attempts}</td>
                      <td className="py-3">{r.times_completed}×</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="badges" className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
        <h2 id="badges" className="text-2xl font-black">Badges</h2>
        {rewards.length === 0 ? <p className="mt-3">Badges appear as {child.display_name} plays.</p> : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {rewards.map((r) => { const b = badgeById(r.reward_type); return b ? (
              <li key={r.reward_type} className="flex items-center gap-2 rounded-full bg-sun-soft px-4 py-2 text-base"><Pic emoji={b.icon} /> {b.name}</li>
            ) : null; })}
          </ul>
        )}
      </section>

      <section aria-labelledby="settings" className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <h2 id="settings" className="text-2xl font-black">Settings</h2>
        <div className="mt-6"><SettingsForm childId={child.id} level={child.learning_level} assigned={child.assigned_activity_ids} /></div>
      </section>

      <section id="delete" aria-labelledby="delete-heading" className="rounded-[var(--radius-card)] border-2 border-[#F3C4C4] bg-surface p-6">
        <h2 id="delete-heading" className="text-2xl font-black">Delete this profile</h2>
        <p className="mt-2 text-base text-muted">This permanently deletes {child.display_name}'s profile, progress and badges. It cannot be undone.</p>
        <form action={deleteChild.bind(null, child.id)} className="mt-4 space-y-4">
          <label className="flex items-start gap-3 text-base">
            <input type="checkbox" name="confirm" className="mt-1 size-6 accent-[#9B1C1C]" />
            <span>Yes, delete {child.display_name}'s profile and all of their data.</span>
          </label>
          {confirm && <p role="alert" className="text-base text-[#8A1C1C]">Please tick the box to confirm.</p>}
          <Button type="submit" variant="danger">Delete profile</Button>
        </form>
      </section>
    </div>
  );
}
