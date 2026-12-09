import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Sunny } from "@/components/brand/Sunny";
import { ButtonLink } from "@/components/ui/Button";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getUser } from "@/lib/data";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = { title: "Choose a new password" };
export const dynamic = "force-dynamic";

/** Reached from a password reset email: the link has already signed the person in. */
export default async function ResetPage() {
  if (!isSupabaseConfigured) return <main className="px-4 py-16"><SetupNotice /></main>;
  const user = await getUser();
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 py-8">
      <Link href="/" aria-label="LearnAble home" className="self-start"><Logo size="sm" /></Link>
      <div className="mt-10 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <Sunny mood={user ? "happy" : "think"} className="mx-auto size-16" />
        {user ? (
          <>
            <h1 className="mt-3 text-center text-3xl font-black">Choose a new password</h1>
            <p className="mt-2 text-center text-muted">For {user.email}</p>
            <div className="mt-6"><ResetForm /></div>
          </>
        ) : (
          <>
            <h1 className="mt-3 text-center text-3xl font-black">This link has expired</h1>
            <p className="mt-2 text-center text-muted">Reset links work once and expire after an hour. Request a fresh one and use the newest email.</p>
            <ButtonLink href="/auth/forgot" className="mt-6 w-full">Send a new link</ButtonLink>
          </>
        )}
      </div>
    </main>
  );
}
