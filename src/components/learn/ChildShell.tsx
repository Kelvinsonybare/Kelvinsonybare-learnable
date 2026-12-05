import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Pic } from "@/components/ui/Pic";
import { avatarPic } from "@/content/avatars";
import type { Child } from "@/lib/data";

/** Calm frame for child-facing screens: logo, the child's picture, and a quiet way back for grown-ups. */
export function ChildShell({ child, children }: { child: Child; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-4xl flex-col px-4 pb-10 pt-4">
      <header className="flex items-center justify-between">
        <Link href="/learn" aria-label="LearnAble, my home"><Logo size="sm" /></Link>
        <span className="flex items-center gap-2 rounded-full bg-surface py-1 pl-1 pr-4 shadow-[var(--shadow-soft)]">
          <span className="grid size-10 place-items-center rounded-full bg-orange-soft text-2xl"><Pic emoji={avatarPic(child.avatar)} /></span>
          <span className="font-display text-lg font-extrabold">{child.display_name}</span>
        </span>
      </header>
      <main id="main" className="mt-6 flex-1">{children}</main>
      <footer className="mt-12 text-center">
        <Link href="/parent/dashboard" className="text-sm text-muted underline underline-offset-4">Grown-ups</Link>
      </footer>
    </div>
  );
}
