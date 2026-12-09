import type { Metadata } from "next";
import Link from "next/link";
import { activities } from "@/content/activities";
import { avatarPic, LEVELS } from "@/content/avatars";
import { getChildren, getProgress, getRewards } from "@/lib/data";
import { summariseSkills } from "@/lib/progress";
import { startLearning } from "@/app/actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Pic } from "@/components/ui/Pic";
import { Sunny } from "@/components/brand/Sunny";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ added?: string; deleted?: string; password?: string }> }) {
  const { added, deleted, password } = await searchParams;
  const pwNote = password === "updated" && <p role="status" className="mt-4 rounded-2xl bg-green-soft px-4 py-3 text-green-deep">Your password has been changed.</p>;
  const children = await getChildren();

  if (children.length === 0) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <Sunny className="mx-auto size-24" />
        <h1 className="mt-4 text-3xl font-black">Let's add your first child</h1>
        <p className="mt-2 text-muted">Create a profile with a nickname and a picture. You can add more children later.</p>
        <ButtonLink href="/parent/children" className="mt-6">Add a child</ButtonLink>
        {pwNote}
        {deleted && <p role="status" className="mt-6 text-green-deep">The profile and all its progress were deleted.</p>}
      </div>
    );
  }

  const cards = await Promise.all(
    children.map(async (c) => {
      const rows = await getProgress(c.id);
      const rewards = await getRewards(c.id);
      const done = rows.filter((r) => r.completed).length;
      const practise = summariseSkills(rows).filter((s) => s.needsPractice).map((s) => s.skill);
      return { c, done, rewards: rewards.length, practise };
    }),
  );

  return (
    <div>
      <h1 className="text-3xl font-black md:text-4xl">Your children</h1>
      <p className="mt-1 text-muted">Pick a child to start learning on this device, or see how they're getting on.</p>
      {added && <p role="status" className="mt-4 rounded-2xl bg-green-soft px-4 py-3 text-green-deep">Profile created. Tap “Start learning” when you're ready.</p>}
      {deleted && <p role="status" className="mt-4 rounded-2xl bg-green-soft px-4 py-3 text-green-deep">The profile and all its progress were deleted.</p>}
      {pwNote}
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {cards.map(({ c, done, rewards, practise }) => (
          <li key={c.id} className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-4">
              <span className="grid size-16 place-items-center rounded-full bg-orange-soft text-4xl"><Pic emoji={avatarPic(c.avatar)} /></span>
              <div>
                <h2 className="text-2xl font-black">{c.display_name}</h2>
                <p className="text-base text-muted">Level: {LEVELS.find((l) => l.value === c.learning_level)?.name}</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-base"><span>Activities finished</span><span className="font-semibold">{done} of {activities.length}</span></div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-cream" role="progressbar" aria-label={`${c.display_name}: activities finished`} aria-valuemin={0} aria-valuemax={activities.length} aria-valuenow={done}>
                <div className="h-full rounded-full bg-green" style={{ width: `${(done / activities.length) * 100}%` }} />
              </div>
              <p className="mt-3 text-base text-muted">🏅 {rewards} badge{rewards === 1 ? "" : "s"} earned</p>
              {practise.length > 0 && <p className="mt-1 text-base">Could use more practice with <strong>{practise.slice(0, 2).join(" and ").toLowerCase()}</strong>.</p>}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <form action={startLearning.bind(null, c.id)}><Button type="submit">Start learning</Button></form>
              <ButtonLink href={`/parent/children/${c.id}`} variant="secondary">Progress & settings</ButtonLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
