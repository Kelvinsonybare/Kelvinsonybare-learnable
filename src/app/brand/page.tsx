import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Sunny, type SunnyMood } from "@/components/brand/Sunny";
import { Pic } from "@/components/ui/Pic";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Brand identity", description: "The LearnAble brand: logo, Sunny the mascot, colour, type, pictures, components, voice and motion." };

const colours = [
  { name: "Warm Orange", hex: "#F28C28", role: "Primary actions, Sunny", text: "Ink text on it: 5.8:1", swatch: "bg-orange" },
  { name: "Soft Green", hex: "#7FCFA4", role: "Progress, success, growth", text: "Ink text on it: 7.7:1", swatch: "bg-green" },
  { name: "Warm Off-white", hex: "#FFF8EF", role: "Page background", text: "Ink text on it: 13.5:1", swatch: "bg-cream border-2 border-line" },
  { name: "Soft Yellow", hex: "#FFD66B", role: "Badges, highlights", text: "Ink text on it: 10.2:1", swatch: "bg-sun" },
  { name: "Light Blue", hex: "#A9DAF5", role: "Audio, listening", text: "Ink text on it: 9.5:1", swatch: "bg-sky" },
  { name: "Ink", hex: "#2B2A33", role: "Text", text: "Softer than black", swatch: "bg-ink" },
  { name: "Deep Orange", hex: "#B04C08", role: "Orange as text or links", text: "On off-white: 5.1:1", swatch: "bg-orange-deep" },
  { name: "Deep Green", hex: "#276B4A", role: "Success text, ticks", text: "On off-white: 6.3:1", swatch: "bg-green-deep" },
];

const voice = [
  { instead: "Wrong!", say: "Not quite. Try again." },
  { instead: "Failed 3 times", say: "Needs more practice with counting" },
  { instead: "Hurry up!", say: "Take your time." },
  { instead: "Poor performance", say: "Could use more practice with letter sounds" },
  { instead: "Level: Below average", say: "Level: First steps" },
];

const moods: { mood: SunnyMood; name: string; when: string }[] = [
  { mood: "happy", name: "Happy", when: "Welcomes and instructions" },
  { mood: "cheer", name: "Cheer", when: "Correct answers and finishing" },
  { mood: "think", name: "Think", when: "Gentle hints after a wrong answer" },
  { mood: "calm", name: "Calm", when: "Card backs and quiet moments" },
];

function Section({ id, n, title, intro, children }: { id: string; n: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t-2 border-line py-14">
      <p className="font-display font-extrabold text-orange-deep">{n}</p>
      <h2 id={`${id}-h`} className="mt-1 text-4xl font-black">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-lg">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function BrandPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <header className="flex items-center justify-between">
        <Link href="/" aria-label="LearnAble home"><Logo size="sm" /></Link>
        <span className="rounded-full bg-surface px-4 py-2 text-base font-semibold shadow-[var(--shadow-soft)]">Brand identity · v1.0</span>
      </header>

      <div className="grid items-center gap-8 py-16 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-6xl font-black leading-[1.02] md:text-7xl">Learn<span className="text-green-deep">Able</span></h1>
          <p className="mt-5 max-w-xl text-2xl font-display font-extrabold">Every child can learn. At their own pace.</p>
          <p className="mt-4 max-w-xl text-lg text-muted">A warm, calm and playful identity for children who need a little extra support, and the grown-ups who help them. Friendly, never clinical.</p>
        </div>
        <div className="grid place-items-center rounded-[var(--radius-xl2)] bg-orange-soft p-10"><Sunny className="size-56" title="Sunny, the LearnAble mascot" /></div>
      </div>

      <Section id="idea" n="01" title="The idea" intro="The name says the promise: every child is able to learn. “Able” is set in green, the colour of growth, because learning grows at its own pace. Sunny, a warm sun with a sprout, carries the same idea into every screen.">
        <ul className="grid gap-4 sm:grid-cols-3">
          {[["Friendly & calm", "Soft colours, round shapes, nothing that flashes or rushes."], ["Inclusive", "Pictures, audio and text together, so no one is left out by one way of learning."], ["Encouraging", "Every attempt counts. Mistakes are part of learning, not failure."]].map(([t, b]) => (
            <li key={t} className="rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]"><h3 className="text-xl font-black">{t}</h3><p className="mt-1 text-muted">{b}</p></li>
          ))}
        </ul>
      </Section>

      <Section id="logo" n="02" title="Logo" intro="Sunny as the mark, beside a rounded wordmark set in Nunito Black. Keep clear space of at least half Sunny's height on every side. Below 24 px, use Sunny alone.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="grid min-h-48 place-items-center rounded-[var(--radius-card)] bg-surface p-8 shadow-[var(--shadow-soft)]"><Logo size="lg" /></div>
          <div className="grid min-h-48 place-items-center rounded-[var(--radius-card)] bg-orange-soft p-8"><Logo size="lg" /></div>
          <div className="grid min-h-48 place-items-center rounded-[var(--radius-card)] bg-ink p-8"><span className="inline-flex items-center gap-2"><Sunny className="size-16" /><span className="font-display text-4xl font-black text-cream">Learn<span className="text-green">Able</span></span></span></div>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-8 rounded-[var(--radius-card)] bg-surface p-6 shadow-[var(--shadow-soft)]">
          {[96, 64, 40, 24].map((s) => (
            <div key={s} className="text-center"><Sunny style={{ width: s, height: s }} /><p className="mt-2 text-sm text-muted">{s} px</p></div>
          ))}
          <div className="text-center"><div className="grid size-24 place-items-center rounded-[22%] bg-orange"><Sunny className="size-16" /></div><p className="mt-2 text-sm text-muted">App icon</p></div>
        </div>
      </Section>

      <Section id="sunny" n="03" title="Meet Sunny" intro="Sunny is a learning friend, not a teacher or a judge. Sunny never frowns. Four moods cover every moment in the app.">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {moods.map((m) => (
            <li key={m.mood} className="rounded-[var(--radius-card)] bg-surface p-6 text-center shadow-[var(--shadow-soft)]">
              <Sunny mood={m.mood} className="mx-auto size-24" />
              <h3 className="mt-3 text-xl font-black">{m.name}</h3>
              <p className="text-base text-muted">{m.when}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="colour" n="04" title="Colour" intro="A warm orange leads, soft green means growth and success, and a warm off-white keeps screens calm. Every text pairing meets WCAG AA. Colour never carries meaning alone: right answers also get a tick and words.">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {colours.map((c) => (
            <li key={c.hex} className="overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-soft)]">
              <div className={`h-24 ${c.swatch}`} />
              <div className="p-4"><h3 className="font-display text-lg font-black">{c.name}</h3><p className="font-mono text-sm">{c.hex}</p><p className="mt-1 text-sm">{c.role}</p><p className="text-sm text-muted">{c.text}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" n="05" title="Typography" intro="Two rounded, highly readable families. Nunito gives headings and buttons their friendly, round voice. Lexend, designed to make reading easier, carries every instruction and sentence.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-surface p-8 shadow-[var(--shadow-soft)]">
            <p className="text-sm text-muted">Display · Nunito ExtraBold & Black</p>
            <p className="mt-2 font-display text-6xl font-black">Aa Bb 123</p>
            <p className="mt-2 font-display text-2xl font-extrabold">Which picture starts with A?</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-surface p-8 shadow-[var(--shadow-soft)]">
            <p className="text-sm text-muted">Reading · Lexend Regular & Medium</p>
            <p className="mt-2 font-sans text-6xl">Aa Bb 123</p>
            <p className="mt-2 text-lg">Body text starts at 18 px. Instructions are short: one idea, one sentence.</p>
          </div>
        </div>
      </Section>

      <Section id="pictures" n="06" title="Pictures" intro="Pictures use the colour emoji already built into every phone and tablet, so they appear instantly, even offline, and feel familiar to children. They are large, centred and always named aloud.">
        <div className="flex flex-wrap gap-4 rounded-[var(--radius-card)] bg-surface p-8 text-6xl shadow-[var(--shadow-soft)]">
          {["🍎", "🐶", "☀️", "🚌", "🔺", "🐟", "🌳", "🎈", "🐢", "🌈"].map((e) => <Pic key={e} emoji={e} />)}
        </div>
      </Section>

      <Section id="components" n="07" title="Components" intro="Large, round and pressable. Touch targets are at least 56 px. Every state uses shape, icon and words, not just colour.">
        <div className="flex flex-wrap gap-3"><Button>Let's start</Button><Button variant="secondary">Listen</Button><Button variant="quiet">Grown-ups</Button></div>
        <div className="mt-6 grid max-w-xl grid-cols-3 gap-4">
          <div className="text-center"><div className="grid aspect-square place-items-center rounded-[var(--radius-card)] border-4 border-line bg-surface text-5xl shadow-[var(--shadow-press)]"><Pic emoji="🍎" /></div><p className="mt-2 text-sm">Answer</p></div>
          <div className="text-center"><div className="relative grid aspect-square place-items-center rounded-[var(--radius-card)] border-4 border-green-deep bg-green-soft text-5xl"><Pic emoji="🍎" /><span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-green-deep text-cream"><Check aria-hidden className="size-5" strokeWidth={3} /></span></div><p className="mt-2 text-sm">Correct: tick + words</p></div>
          <div className="text-center"><div className="relative grid aspect-square place-items-center rounded-[var(--radius-card)] border-4 border-line bg-cream text-5xl"><Pic emoji="⚽" className="opacity-40" /><span className="absolute right-2 top-1 text-xs font-semibold text-muted">try another</span></div><p className="mt-2 text-sm">Try again: soft, no red</p></div>
        </div>
      </Section>

      <Section id="voice" n="08" title="Voice & tone" intro="Sunny sounds like a patient friend: short sentences, plain words, always kind. For grown-ups, progress is described as practice, never as a verdict on a child.">
        <ul className="max-w-3xl divide-y-2 divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-soft)]">
          <li className="grid grid-cols-2 gap-4 px-6 py-3 text-sm font-semibold text-muted" aria-hidden><span>Instead of</span><span>Say</span></li>
          {voice.map((v) => (
            <li key={v.say} className="grid grid-cols-2 gap-4 px-6 py-4"><span className="text-muted line-through decoration-2"><span className="sr-only">Instead of: </span>{v.instead}</span><span className="font-semibold"><span className="sr-only">Say: </span>{v.say}</span></li>
          ))}
        </ul>
      </Section>

      <Section id="motion" n="09" title="Motion" intro="Motion confirms, it never distracts. A small pop for a right answer, a gentle nudge for a try-again, nothing that flashes, loops or counts down. All motion switches off when a device asks for reduced motion.">
        <div className="flex flex-wrap gap-6">
          <div className="anim-pop grid size-28 place-items-center rounded-[var(--radius-card)] bg-green-soft text-5xl"><Pic emoji="⭐" /></div>
          <div className="grid size-28 place-items-center rounded-[var(--radius-card)] bg-surface text-center text-sm shadow-[var(--shadow-soft)]">No timers<br />No flashing</div>
        </div>
      </Section>
    </div>
  );
}
