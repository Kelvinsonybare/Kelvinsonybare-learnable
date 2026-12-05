import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { activities, getActivity } from "@/content/activities";
import { CATEGORIES, type Category } from "@/content/types";
import { getActiveChild } from "@/lib/data";
import { ActivityPlayer } from "@/components/activities/ActivityPlayer";

export function generateStaticParams() {
  return activities.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: getActivity(id)?.title ?? "Activity" };
}

export default async function ActivityPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ from?: string }> }) {
  const { id } = await params;
  const { from } = await searchParams;
  const activity = getActivity(id);
  if (!activity) notFound();
  const child = await getActiveChild();
  if (!child) redirect("/parent/dashboard");
  const back = from && CATEGORIES.includes(from as Category) ? `/learn/${from}` : "/learn";
  return <ActivityPlayer activity={activity} childId={child.id} childName={child.display_name} backHref={back} />;
}
