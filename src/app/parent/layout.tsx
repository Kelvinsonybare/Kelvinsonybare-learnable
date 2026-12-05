import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { signOut } from "@/app/actions";

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) return <main className="px-4 py-16"><SetupNotice /></main>;
  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <header className="border-b-2 border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/parent/dashboard" aria-label="LearnAble, grown-ups dashboard"><Logo size="sm" /></Link>
          <nav aria-label="Grown-ups" className="flex flex-wrap items-center gap-1 text-base font-semibold">
            <Link href="/parent/dashboard" className="rounded-full px-4 py-2 hover:bg-cream">Dashboard</Link>
            <Link href="/parent/children" className="rounded-full px-4 py-2 hover:bg-cream">Add a child</Link>
            <form action={signOut}><button className="rounded-full px-4 py-2 text-muted hover:bg-cream">Sign out</button></form>
          </nav>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-5xl px-4 py-8 md:py-12">{children}</main>
    </div>
  );
}
