import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Sunny } from "@/components/brand/Sunny";
import { Pic } from "@/components/ui/Pic";
import { ButtonLink } from "@/components/ui/Button";
import { CATEGORIES, CATEGORY_INFO } from "@/content/types";
import { activities, TRY_IDS } from "@/content/activities";

const promises = [
  { icon: "🔊", title: "Hear every instruction", body: "Each step can be read aloud, slowly and clearly, as many times as needed." },
  { icon: "🐢", title: "Your own pace", body: "No timers, no rushing and no penalty for taking longer. Try again as often as you like." },
  { icon: "🌱", title: "Kind feedback", body: "Gentle hints after a wrong answer, and stars and badges for every activity finished." },
  { icon: "👀", title: "Calm, clear screens", body: "Big buttons, large text, one thing to do at a time and no flashing animations." },
];

export default function Home() {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-2">
          <Link href="/brand" className="hidden rounded-full px-4 py-2 font-semibold hover:bg-surface sm:inline-block">Our brand</Link>
          <Link href="/auth" className="rounded-full px-4 py-2 font-semibold hover:bg-surface">Sign in</Link>
        </nav>
      </header>

      <main id="main">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-6 md:grid-cols-2 md:pt-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-green-soft px-4 py-1 font-semibold text-green-deep">For children aged about 3 to 12</p>
            <h1 className="mt-4 text-5xl font-black leading-[1.05] md:text-6xl">
              Every child can learn. <span className="text-orange-deep">At their own pace.</span>
            </h1>
            <p className="mt-5 max-w-xl text-xl">
              LearnAble helps children who need a little extra support practise letters, numbers, memory and everyday words, with pictures, audio and gentle encouragement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/auth?mode=signup">Get started free</ButtonLink>
              <ButtonLink href="/try/lit-letter-pictures-1" variant="secondary">Try an activity</ButtonLink>
            </div>
            <p className="mt-4 text-base text-muted">For parents, guardians and teachers. Children never need an email. <Link href="/auth" className="font-semibold text-orange-deep underline underline-offset-4">Sign in</Link></p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-6 -z-10 rounded-full bg-sun-soft blur-2xl" />
            <div className="rounded-[var(--radius-xl2)] bg-surface p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-start gap-3">
                <Sunny className="size-16 shrink-0" />
                <div className="rounded-2xl bg-cream px-4 py-3 font-display text-xl font-extrabold">Which picture starts with A?</div>
              </div>
              <p className="mt-4 text-center font-display text-6xl font-black text-orange-deep">A</p>
              <div className="mt-4 grid grid-cols-3 gap-3" aria-hidden>
                <div className="grid aspect-square place-items-center rounded-2xl border-4 border-green-deep bg-green-soft text-5xl"><Pic emoji="🍎" /></div>
                <div className="grid aspect-square place-items-center rounded-2xl border-4 border-line text-5xl"><Pic emoji="⚽" /></div>
                <div className="grid aspect-square place-items-center rounded-2xl border-4 border-line text-5xl"><Pic emoji="🐱" /></div>
              </div>
              <p className="mt-4 text-center font-display text-lg font-extrabold text-green-deep">✓ Correct! Apple starts with A.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="what" className="bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="what" className="text-center text-4xl font-black">{activities.length} activities, four kinds of learning</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((c) => (
                <li key={c} className={`relative rounded-[var(--radius-card)] p-6 ${CATEGORY_INFO[c].tint}`}>
                  <Pic emoji={CATEGORY_INFO[c].icon} className="text-5xl" />
                  <h3 className="mt-3 text-2xl font-black">{CATEGORY_INFO[c].name}</h3>
                  <p className="mt-1">{CATEGORY_INFO[c].blurb}</p>
                  <Link href={`/try/${TRY_IDS[CATEGORIES.indexOf(c)]}`} className="mt-3 inline-block font-semibold text-orange-deep underline underline-offset-4 after:absolute after:inset-0">Try one</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="how" className="mx-auto max-w-6xl px-4 py-16">
          <h2 id="how" className="text-center text-4xl font-black">Made for children who learn differently</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {promises.map((p) => (
              <li key={p.title} className="flex gap-4 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
                <Pic emoji={p.icon} className="text-4xl" />
                <div>
                  <h3 className="text-xl font-black">{p.title}</h3>
                  <p className="mt-1 text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="grownups" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="grid items-center gap-8 rounded-[var(--radius-xl2)] bg-green-soft p-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 id="grownups" className="text-3xl font-black">For parents and teachers</h2>
              <p className="mt-2 max-w-2xl text-lg">
                Choose activities, see what's been practised and spot where a little more practice could help, in plain, kind language. LearnAble supports learning; it never diagnoses.
              </p>
            </div>
            <ButtonLink href="/auth?mode=signup">Create a free account</ButtonLink>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-base text-muted">
          <Logo size="sm" />
          <nav aria-label="Footer" className="flex gap-4">
            <Link href="/privacy" className="underline underline-offset-4">Privacy & child safety</Link>
            <Link href="/brand" className="underline underline-offset-4">Brand</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
