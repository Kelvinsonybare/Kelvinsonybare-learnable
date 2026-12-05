import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getActivity, TRY_IDS } from "@/content/activities";
import { ActivityPlayer } from "@/components/activities/ActivityPlayer";


export function generateStaticParams() {
  return TRY_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: `Try: ${getActivity(id)?.title ?? "an activity"}` };
}

export default async function TryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const activity = TRY_IDS.includes(id) ? getActivity(id) : undefined;
  if (!activity) notFound();
  return <ActivityPlayer activity={activity} childId={null} childName="friend" backHref="/" />;
}
