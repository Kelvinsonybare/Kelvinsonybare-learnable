import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Sunny } from "@/components/brand/Sunny";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getUser } from "@/lib/data";
import { AuthForm } from "./AuthForm";

export const metadata: Metadata = { title: "Parent and teacher sign in" };

export default async function AuthPage({ searchParams }: { searchParams: Promise<{ mode?: string; next?: string }> }) {
  const { mode, next = "/parent/dashboard" } = await searchParams;
  if (!isSupabaseConfigured) return <main className="px-4 py-16"><SetupNotice /></main>;
  if (await getUser()) redirect(next.startsWith("/") ? next : "/parent/dashboard");
  const signup = mode === "signup";
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 py-8">
      <Link href="/" aria-label="LearnAble home" className="self-start"><Logo size="sm" /></Link>
      <div className="mt-10 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <Sunny mood="happy" className="mx-auto size-16" />
        <h1 className="mt-3 text-center text-3xl font-black">{signup ? "Create a grown-up account" : "Welcome back"}</h1>
        <p className="mt-2 text-center text-muted">
          {signup ? "Accounts are for parents, guardians and teachers. Children never need an email." : "Sign in to see your children's learning."}
        </p>
        <div className="mt-6"><AuthForm mode={signup ? "signup" : "signin"} next={next} /></div>
      </div>
      <p className="mt-6 text-center text-sm text-muted"><Link href="/privacy" className="underline underline-offset-4">How we protect children's data</Link></p>
    </main>
  );
}
