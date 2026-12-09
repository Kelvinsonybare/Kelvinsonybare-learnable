"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ACTIVE_CHILD_COOKIE, getChild, getProgress } from "@/lib/data";
import { qualifyingBadges, starsFor } from "@/lib/progress";
import { getActivity, stepsIn } from "@/content/activities";
import { AVATARS } from "@/content/avatars";

export interface FormState {
  error?: string;
  message?: string;
}

const clean = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
const safeNext = (v: string) => (v.startsWith("/") && !v.startsWith("//") ? v : "/parent/dashboard");

/* ----------------------------- Auth ----------------------------- */

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = clean(form.get("email"));
  const password = clean(form.get("password"));
  if (!email || !password) return { error: "Please enter your email and password." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email and password don't match. Please try again." };
  redirect(safeNext(clean(form.get("next"))));
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const email = clean(form.get("email"));
  const password = clean(form.get("password"));
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter a valid email address." };
  if (password.length < 8) return { error: "Please choose a password with at least 8 characters." };
  if (form.get("adult") !== "on") return { error: "Please confirm you are a parent, guardian or teacher aged 18 or over." };

  // Prefer the address the person is actually using, so every deployment links back to itself.
  const origin = (await headers()).get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });
  if (error) {
    if (error.message.includes("registered")) return { error: "An account with this email already exists. Try signing in." };
    if (error.code === "over_email_send_rate_limit" || /rate limit/i.test(error.message)) return { error: "We're sending a lot of emails right now. Please try again in a few minutes." };
    return { error: "We couldn't create your account. Please try again." };
  }
  if (!data.session) return { message: "Check your email to confirm your account, then sign in." };
  redirect("/parent/children?new=1");
}

/** Sends a password reset link. Always answers the same way, so it never reveals whether an account exists. */
export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const email = clean(form.get("email"));
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter a valid email address." };
  const origin = (await headers()).get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "";
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/auth/reset` });
  if (error && (error.code === "over_email_send_rate_limit" || /rate|security purposes/i.test(error.message))) return { error: "Too many requests. Please wait a few minutes and try again." };
  return { message: "If an account uses that email, we've sent a link to reset the password. It works once and expires in an hour." };
}

/** Sets a new password for the person signed in through a reset link. */
export async function updatePassword(_: FormState, form: FormData): Promise<FormState> {
  const password = clean(form.get("password"));
  const confirm = clean(form.get("confirm"));
  if (password.length < 8) return { error: "Please choose a password with at least 8 characters." };
  if (password !== confirm) return { error: "Those passwords don't match. Please type them again." };
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "This reset link has expired. Please request a new one." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: /different from the old/i.test(error.message) ? "Please choose a password you haven't used before." : "We couldn't update your password. Please try again." };
  redirect("/parent/dashboard?password=updated");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  (await cookies()).delete(ACTIVE_CHILD_COOKIE);
  redirect("/");
}

/* --------------------------- Children --------------------------- */

export async function createChild(_: FormState, form: FormData): Promise<FormState> {
  const name = clean(form.get("display_name")).slice(0, 30);
  const avatar = clean(form.get("avatar"));
  const level = Number(form.get("learning_level"));
  if (!name) return { error: "Please choose a name or nickname for your child." };
  if (!AVATARS.some((a) => a.id === avatar)) return { error: "Please choose a picture." };
  if (![1, 2, 3].includes(level)) return { error: "Please choose a learning level." };
  if (form.get("consent") !== "on") return { error: "Please give consent to create this profile." };

  const supabase = await createClient();
  const { error } = await supabase.from("children").insert({
    display_name: name,
    avatar,
    learning_level: level,
    consent_given_at: new Date().toISOString(),
  });
  if (error) return { error: "We couldn't save this profile. Please try again." };
  revalidatePath("/parent", "layout");
  redirect("/parent/dashboard?added=1");
}

export async function updateChild(childId: string, _: FormState, form: FormData): Promise<FormState> {
  const level = Number(form.get("learning_level"));
  const assigned = form.getAll("assigned").map(String).filter((id) => getActivity(id));
  if (![1, 2, 3].includes(level)) return { error: "Please choose a learning level." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("children")
    .update({ learning_level: level, assigned_activity_ids: assigned })
    .eq("id", childId);
  if (error) return { error: "We couldn't save these changes. Please try again." };
  revalidatePath(`/parent/children/${childId}`);
  return { message: "Saved." };
}

export async function deleteChild(childId: string, form: FormData) {
  if (form.get("confirm") !== "on") redirect(`/parent/children/${childId}?confirm=1#delete`);
  const supabase = await createClient();
  await supabase.from("children").delete().eq("id", childId); // progress + rewards cascade
  const jar = await cookies();
  if (jar.get(ACTIVE_CHILD_COOKIE)?.value === childId) jar.delete(ACTIVE_CHILD_COOKIE);
  revalidatePath("/parent", "layout");
  redirect("/parent/dashboard?deleted=1");
}

/** Switches this device into learning mode for one of your children. */
export async function startLearning(childId: string) {
  const child = await getChild(childId); // RLS: null unless it's yours
  if (!child) redirect("/parent/dashboard");
  (await cookies()).set(ACTIVE_CHILD_COOKIE, child.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  redirect("/learn");
}

/* --------------------------- Progress --------------------------- */

export interface SaveResult {
  ok: boolean;
  stars?: number;
  newBadges?: string[];
}

export async function saveAttempt(input: {
  childId: string;
  activityId: string;
  attempts: number;
  correct: number;
  seconds: number;
}): Promise<SaveResult> {
  const activity = getActivity(input.activityId);
  if (!activity) return { ok: false };
  const total = stepsIn(activity);
  const correct = Math.min(Math.max(Math.round(input.correct), 0), total);
  const attempts = Math.max(Math.round(input.attempts), correct);
  const stars = starsFor(total, attempts);

  const supabase = await createClient();
  const { error } = await supabase.rpc("record_attempt", {
    p_child_id: input.childId,
    p_activity_id: activity.id,
    p_attempts: attempts,
    p_correct: correct,
    p_total: total,
    p_stars: stars,
    p_seconds: Math.round(input.seconds),
  });
  if (error) return { ok: false };

  // Award any badges newly earned.
  const rows = await getProgress(input.childId);
  const { data: had } = await supabase.from("rewards").select("reward_type").eq("child_id", input.childId);
  const already = new Set((had ?? []).map((r) => r.reward_type));
  const fresh = qualifyingBadges(rows).filter((b) => !already.has(b));
  if (fresh.length) {
    await supabase.from("rewards").upsert(
      fresh.map((reward_type) => ({ child_id: input.childId, reward_type })),
      { onConflict: "child_id,reward_type", ignoreDuplicates: true },
    );
  }
  revalidatePath("/learn", "layout");
  revalidatePath(`/parent/children/${input.childId}`);
  return { ok: true, stars, newBadges: fresh };
}
