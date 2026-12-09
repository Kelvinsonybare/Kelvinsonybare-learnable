import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Sunny } from "@/components/brand/Sunny";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { ForgotForm } from "./ForgotForm";

export const metadata: Metadata = { title: "Reset your password" };

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ link?: string }> }) {
  const { link } = await searchParams;
  if (!isSupabaseConfigured) return <main className="px-4 py-16"><SetupNotice /></main>;
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 py-8">
      <Link href="/" aria-label="LearnAble home" className="self-start"><Logo size="sm" /></Link>
      <div className="mt-10 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <Sunny mood="think" className="mx-auto size-16" />
        <h1 className="mt-3 text-center text-3xl font-black">Forgot your password?</h1>
        <p className="mt-2 text-center text-muted">Enter the email you signed up with. We'll send a link to choose a new password.</p>
        {link === "expired" && (
          <p role="alert" className="mt-5 rounded-2xl bg-orange-soft p-4 text-center font-semibold">That reset link has expired or was already used. Request a new one below.</p>
        )}
        <div className="mt-6"><ForgotForm /></div>
      </div>
    </main>
  );
}
