import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { activitiesIn } from "@/content/activities";
import { CATEGORIES, CATEGORY_INFO, type Category } from "@/content/types";
import { getActiveChild, getProgress } from "@/lib/data";
import { ChildShell } from "@/components/learn/ChildShell";
import { ActivityCard } from "@/components/learn/ActivityCard";
import { Pic } from "@/components/ui/Pic";
import { LEVELS } from "@/content/avatars";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  return { title: CATEGORY_INFO[category as Category]?.name ?? "Learn" };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!CATEGORIES.includes(category as Category)) notFound();
  const child = await getActiveChild();
  if (!child) redirect("/parent/dashboard");
  const info = CATEGORY_INFO[category as Category];
  const rows = await getProgress(child.id);
  const stars = new Map(rows.map((r) => [r.activity_id, r.best_stars]));
  const list = activitiesIn(category as Category);

  return (
    <ChildShell child={child}>
      <Link href="/learn" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface px-4 font-display font-extrabold shadow-[var(--shadow-soft)]"><ArrowLeft aria-hidden className="size-5" /> Home</Link>
      <h1 className="mt-6 flex items-center gap-3 text-4xl font-black"><Pic emoji={info.icon} /> {info.name}</h1>
      <p className="mt-1 text-xl">{info.blurb}</p>
      {LEVELS.map((l) => {
        const inLevel = list.filter((a) => a.level === l.value);
        if (!inLevel.length) return null;
        return (
          <section key={l.value} aria-labelledby={`level-${l.value}`} className="mt-8">
            <h2 id={`level-${l.value}`} className="font-display text-2xl font-black">{l.name}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {inLevel.map((a) => <li key={a.id}><ActivityCard activity={a} stars={stars.get(a.id)} from={category} /></li>)}
            </ul>
          </section>
        );
      })}
    </ChildShell>
  );
}
