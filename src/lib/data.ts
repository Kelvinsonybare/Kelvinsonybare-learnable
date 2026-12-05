import "server-only";
import { cookies } from "next/headers";
import { createClient } from "./supabase/server";
import type { ProgressRow } from "./progress";

export const ACTIVE_CHILD_COOKIE = "la_child";

export interface Child {
  id: string;
  display_name: string;
  avatar: string;
  learning_level: number;
  assigned_activity_ids: string[];
  created_at: string;
}

export async function getUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getChildren(): Promise<Child[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("children")
    .select("id, display_name, avatar, learning_level, assigned_activity_ids, created_at")
    .order("created_at");
  return (data ?? []) as Child[];
}

/** RLS guarantees this returns null for a child the signed-in adult does not own. */
export async function getChild(id: string): Promise<Child | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("children")
    .select("id, display_name, avatar, learning_level, assigned_activity_ids, created_at")
    .eq("id", id)
    .maybeSingle();
  return (data as Child) ?? null;
}

export async function getActiveChild(): Promise<Child | null> {
  const id = (await cookies()).get(ACTIVE_CHILD_COOKIE)?.value;
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  return getChild(id);
}

export async function getProgress(childId: string): Promise<ProgressRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("activity_progress")
    .select("activity_id, attempts, correct_answers, total_questions, times_completed, best_stars, seconds_spent, completed, last_completed_at")
    .eq("child_id", childId);
  return (data ?? []) as ProgressRow[];
}

export async function getRewards(childId: string): Promise<{ reward_type: string; earned_at: string }[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("rewards").select("reward_type, earned_at").eq("child_id", childId).order("earned_at");
  return data ?? [];
}
