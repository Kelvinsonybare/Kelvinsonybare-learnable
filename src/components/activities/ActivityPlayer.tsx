"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, RotateCcw, Volume2, VolumeX, Play, House } from "lucide-react";
import type { Activity, ChoiceActivity, ChoiceQuestion, MemoryActivity, Stimulus } from "@/content/types";
import { saveAttempt, type SaveResult } from "@/app/actions";
import { badgeById } from "@/lib/progress";
import { Sunny, type SunnyMood } from "@/components/brand/Sunny";
import { Pic } from "@/components/ui/Pic";
import { Button, buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useSpeech } from "./useSpeech";

/* Deterministic shuffle so the right answer isn't always first, but the order is stable. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}
function shuffle<T>(items: T[], seed: string): T[] {
  const r = seeded(seed);
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = "intro" | "play" | "done";

/** `childId` null = try-it mode: everything works, nothing is saved. */
export function ActivityPlayer({ activity, childId, childName, backHref }: { activity: Activity; childId: string | null; childName: string; backHref: string }) {
  const speech = useSpeech();
  const [phase, setPhase] = useState<Phase>("intro");
  const [round, setRound] = useState(0); // bump to replay
  const [result, setResult] = useState<SaveResult | null>(null);
  const [saving, setSaving] = useState(false);
  const lastSaid = useRef("");
  const startedAt = useRef(0);
  const pending = useRef<{ attempts: number; correct: number } | null>(null);

  const say = useCallback(
    (text: string, force = false) => {
      lastSaid.current = text;
      speech.speak(text, force);
    },
    [speech],
  );

  const persist = useCallback(async () => {
    if (!pending.current) return;
    if (!childId) {
      const { starsFor } = await import("@/lib/progress");
      const total = activity.kind === "choice" ? activity.questions.length : activity.pairs.length;
      setResult({ ok: true, stars: starsFor(total, pending.current.attempts), newBadges: [] });
      return;
    }
    setSaving(true);
    const seconds = (Date.now() - startedAt.current) / 1000;
    const res = await saveAttempt({ childId, activityId: activity.id, attempts: pending.current.attempts, correct: pending.current.correct, seconds }).catch(() => ({ ok: false }) as SaveResult);
    setResult(res);
    setSaving(false);
  }, [activity, childId]);

  const finish = useCallback(
    (attempts: number, correct: number) => {
      pending.current = { attempts, correct };
      setPhase("done");
      say(`Well done, ${childName}! You finished ${activity.title}.`);
      void persist();
    },
    [activity.title, childName, persist, say],
  );

  const start = () => {
    startedAt.current = Date.now();
    setResult(null);
    setPhase("play");
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 pb-10 pt-4">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2">
        <Link href={backHref} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface px-4 font-display font-extrabold shadow-[var(--shadow-soft)]">
          <ArrowLeft aria-hidden className="size-5" /> Back
        </Link>
        <h1 className="truncate text-center font-display text-xl font-black">{activity.title}</h1>
        {speech.supported ? (
          <button
            type="button"
            onClick={speech.toggle}
            aria-pressed={speech.enabled}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface px-4 font-display font-extrabold shadow-[var(--shadow-soft)]"
          >
            {speech.enabled ? <Volume2 aria-hidden className="size-5" /> : <VolumeX aria-hidden className="size-5" />}
            <span className="sr-only sm:not-sr-only">{speech.enabled ? "Sound on" : "Sound off"}</span>
          </button>
        ) : (
          <span className="w-12" />
        )}
      </div>

      {phase === "intro" && (
        <div className="anim-rise mt-10 flex flex-1 flex-col items-center text-center">
          <Sunny mood="happy" className="size-32" />
          <Pic emoji={activity.icon} className="mt-4 text-6xl" />
          <p className="mt-4 max-w-md font-display text-2xl font-extrabold leading-snug">{activity.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={() => { say(activity.intro, true); }} variant="secondary"><Volume2 aria-hidden className="size-5" /> Listen</Button>
            <Button onClick={start}><Play aria-hidden className="size-5" /> Let's start</Button>
          </div>
        </div>
      )}

      {phase === "play" && activity.kind === "choice" && (
        <ChoiceGame key={round} activity={activity} say={say} repeat={() => say(lastSaid.current, true)} onDone={finish} />
      )}
      {phase === "play" && activity.kind === "memory" && (
        <MemoryGame key={round} activity={activity} say={say} onDone={finish} />
      )}

      {phase === "done" && (
        <div className="anim-rise mt-8 flex flex-1 flex-col items-center text-center" role="status" aria-live="polite">
          <Sunny mood="cheer" className="anim-pop size-36" />
          <h2 className="mt-4 text-4xl font-black">Well done, {childName}!</h2>
          <p className="mt-2 text-xl">You finished {activity.title}.</p>
          {saving && <p className="mt-6 text-muted">Saving your stars…</p>}
          {!childId && <p className="mt-4 max-w-md text-base text-muted">This was a try-out, so nothing was saved. Create a free account to keep stars, badges and progress.</p>}
          {result?.ok && (
            <>
              <p className="mt-6 text-6xl" aria-label={`You earned ${result.stars} of 3 stars`}>
                <span className="pic">{"⭐".repeat(result.stars ?? 1)}</span>
                <span className="pic opacity-20">{"⭐".repeat(3 - (result.stars ?? 1))}</span>
              </p>
              {result.newBadges && result.newBadges.length > 0 && (
                <div className="anim-pop mt-6 rounded-[var(--radius-card)] bg-sun-soft px-6 py-4">
                  <p className="font-display text-lg font-extrabold">New badge!</p>
                  <ul className="mt-2 flex flex-wrap justify-center gap-3">
                    {result.newBadges.map((id) => { const b = badgeById(id); return b ? <li key={id} className="flex items-center gap-2 text-lg"><Pic emoji={b.icon} className="text-3xl" /> {b.name}</li> : null; })}
                  </ul>
                </div>
              )}
            </>
          )}
          {result && !result.ok && (
            <div className="mt-6 rounded-2xl bg-orange-soft px-5 py-4">
              <p>We couldn't save just now. Your stars are safe to try again.</p>
              <Button className="mt-3" variant="secondary" onClick={() => void persist()}>Try saving again</Button>
            </div>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="secondary" onClick={() => { setRound((r) => r + 1); start(); }}><RotateCcw aria-hidden className="size-5" /> Play again</Button>
            <Link href={childId ? "/learn" : backHref} className={buttonClass("primary")}><House aria-hidden className="size-5" /> {childId ? "Home" : "Back"}</Link>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ChoiceGame({ activity, say, repeat, onDone }: { activity: ChoiceActivity; say: (t: string, force?: boolean) => void; repeat: () => void; onDone: (attempts: number, correct: number) => void }) {
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [mood, setMood] = useState<SunnyMood>("happy");
  const [feedback, setFeedback] = useState("");
  const q = activity.questions[index];
  const options = useMemo(() => shuffle(q.options, `${activity.id}:${index}`), [activity.id, index, q.options]);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    say(q.prompt);
  }, [q, say]);
  useEffect(() => {
    if (solved) nextRef.current?.focus();
  }, [solved]);

  const choose = (id: string) => {
    if (solved || wrong.includes(id)) return;
    setAttempts((a) => a + 1);
    if (id === q.answer) {
      setSolved(true);
      setMood("cheer");
      setFeedback(q.explain);
      say(q.explain);
    } else {
      setWrong((w) => [...w, id]);
      setMood("think");
      const hint = q.hint ?? "Not quite. Try again.";
      setFeedback(`Not quite. ${hint}`);
      say(`Not quite. ${hint}`);
    }
  };

  const next = () => {
    if (index + 1 >= activity.questions.length) {
      onDone(attempts, activity.questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setWrong([]);
    setSolved(false);
    setMood("happy");
    setFeedback("");
  };

  return (
    <div className="mt-6 flex flex-1 flex-col">
      <Steps current={index} total={activity.questions.length} />

      <div className="mt-6 flex items-start gap-3">
        <Sunny mood={mood} className={cn("size-16 shrink-0", mood === "cheer" && "anim-pop")} />
        <div className="flex-1 rounded-[var(--radius-card)] bg-surface p-4 shadow-[var(--shadow-soft)]">
          <p className="font-display text-2xl font-extrabold leading-snug md:text-3xl">{q.prompt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => say(q.prompt, true)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sky-soft px-4 font-display font-extrabold">
              <Volume2 aria-hidden className="size-5" /> Listen
            </button>
            <button type="button" onClick={repeat} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sky-soft px-4 font-display font-extrabold">
              <RotateCcw aria-hidden className="size-5" /> Again
            </button>
          </div>
        </div>
      </div>

      {q.show && <StimulusView show={q.show} say={say} />}

      <div role="group" aria-label="Answers" className={cn("mt-6 grid gap-3 sm:gap-4", options.length === 4 ? "grid-cols-2" : "grid-cols-3")}>
        {options.map((o) => {
          const isWrong = wrong.includes(o.id);
          const isRight = solved && o.id === q.answer;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => choose(o.id)}
              aria-label={o.say}
              aria-disabled={solved || isWrong}
              className={cn(
                "relative flex aspect-square min-h-24 flex-col items-center justify-center rounded-[var(--radius-card)] border-4 bg-surface shadow-[var(--shadow-press)] transition-transform active:translate-y-0.5",
                isRight ? "anim-pop border-green-deep bg-green-soft" : isWrong ? "anim-nudge border-line bg-cream" : "border-line hover:border-orange",
              )}
            >
              {o.pic && <Pic emoji={o.pic} className={cn("text-5xl sm:text-6xl", isWrong && "opacity-40")} />}
              {o.label && <span className={cn("font-display text-5xl font-black sm:text-6xl", isWrong && "opacity-40")}>{o.label}</span>}
              {isRight && <span className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-green-deep text-cream"><Check aria-hidden className="size-6" strokeWidth={3} /></span>}
              {isWrong && <span className="absolute right-2 top-2 text-sm font-semibold text-muted">try another</span>}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className={cn("mt-5 min-h-8 text-center font-display text-xl font-extrabold", solved ? "text-green-deep" : "text-orange-deep")}>
        {feedback && (solved ? <>✓ {feedback}</> : feedback)}
      </p>

      {solved && (
        <div className="mt-4 flex justify-center">
          <button ref={nextRef} type="button" onClick={next} className={buttonClass("primary", "min-w-48")}>
            {index + 1 >= activity.questions.length ? "Finish" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

function StimulusView({ show, say }: { show: Stimulus; say: (t: string, force?: boolean) => void }) {
  return (
    <div className="mt-6 flex justify-center">
      {show.sequence ? (
        <ol aria-label="Pattern" className="flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius-card)] bg-surface p-4 shadow-[var(--shadow-soft)]">
          {show.sequence.map((p, i) => <li key={i}><Pic emoji={p} className="text-4xl sm:text-5xl" /></li>)}
          <li aria-label="What comes next?" className="grid size-14 place-items-center rounded-2xl border-4 border-dashed border-orange font-display text-3xl font-black text-orange-deep sm:size-16">?</li>
        </ol>
      ) : show.count ? (
        <div role="img" aria-label={`${show.count} pictures to count`} className="flex max-w-sm flex-wrap justify-center gap-2 rounded-[var(--radius-card)] bg-surface p-4 shadow-[var(--shadow-soft)]">
          {Array.from({ length: show.count }, (_, i) => <Pic key={i} emoji={show.pic ?? "⭐"} className="text-4xl sm:text-5xl" />)}
        </div>
      ) : show.text ? (
        <button type="button" onClick={() => say(show.text!, true)} aria-label={`${show.text}. Tap to hear it.`} className="rounded-[var(--radius-card)] bg-surface px-10 py-4 shadow-[var(--shadow-soft)]">
          <span className="font-display text-7xl font-black text-orange-deep">{show.text}</span>
          <span className="mt-1 flex items-center justify-center gap-1 text-sm text-muted"><Volume2 aria-hidden className="size-4" /> tap to hear</span>
        </button>
      ) : show.pic ? (
        <div className="rounded-[var(--radius-card)] bg-surface px-10 py-4 shadow-[var(--shadow-soft)]"><Pic emoji={show.pic} className="text-8xl" /></div>
      ) : null}
    </div>
  );
}

function Steps({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} aria-valuetext={`${current + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cn("h-3 rounded-full transition-all", i < current ? "w-8 bg-green" : i === current ? "w-10 bg-orange" : "w-8 bg-line")} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

interface Card { key: string; pic: string; say: string; }

function MemoryGame({ activity, say, onDone }: { activity: MemoryActivity; say: (t: string, force?: boolean) => void; onDone: (attempts: number, correct: number) => void }) {
  const cards = useMemo<Card[]>(() => shuffle(activity.pairs.flatMap((p, i) => [{ key: `${i}a`, ...p }, { key: `${i}b`, ...p }]), activity.id), [activity]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [mood, setMood] = useState<SunnyMood>("happy");
  const busy = open.length === 2;

  useEffect(() => { say("Turn over two cards. Find two that match."); }, [say]);

  const flip = (i: number) => {
    if (busy || open.includes(i) || found.includes(cards[i].pic)) return;
    say(cards[i].say);
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      setTries((t) => t + 1);
      const [a, b] = next.map((n) => cards[n]);
      if (a.pic === b.pic) {
        const nowFound = [...found, a.pic];
        setFound(nowFound);
        setOpen([]);
        setMood("cheer");
        setFeedback(`Yes! Two ${a.say}s.`);
        say(`Yes! Two ${a.say}s. A match!`);
        if (nowFound.length === activity.pairs.length) setTimeout(() => onDone(tries + 1, activity.pairs.length), 900);
      } else {
        setMood("think");
        setFeedback("Not a match. They'll turn back. Try again!");
        say("Not a match. Try again.");
        setTimeout(() => { setOpen([]); setMood("happy"); }, 1400);
      }
    }
  };

  return (
    <div className="mt-6 flex flex-1 flex-col">
      <div className="flex items-center gap-3">
        <Sunny mood={mood} className={cn("size-16 shrink-0", mood === "cheer" && "anim-pop")} />
        <p className="font-display text-2xl font-extrabold">Find the matching pairs.</p>
      </div>
      <p className="mt-2 text-muted">Pairs found: {found.length} of {activity.pairs.length}</p>
      <div className={cn("mt-6 grid gap-3", cards.length > 8 ? "grid-cols-4 sm:grid-cols-5" : "grid-cols-3 sm:grid-cols-4")}>
        {cards.map((c, i) => {
          const shown = open.includes(i) || found.includes(c.pic);
          const matched = found.includes(c.pic);
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => flip(i)}
              aria-label={shown ? c.say : `Card ${i + 1}, face down`}
              aria-disabled={matched}
              className={cn(
                "relative grid aspect-square place-items-center rounded-[var(--radius-card)] border-4 shadow-[var(--shadow-press)] transition-transform active:translate-y-0.5",
                matched ? "border-green-deep bg-green-soft" : shown ? "anim-pop border-orange bg-surface" : "border-transparent bg-orange",
              )}
            >
              {shown ? <Pic emoji={c.pic} className="text-5xl sm:text-6xl" /> : <Sunny mood="calm" className="size-3/5 opacity-90" />}
              {matched && <span className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-green-deep text-cream"><Check aria-hidden className="size-5" strokeWidth={3} /></span>}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-5 min-h-8 text-center font-display text-xl font-extrabold text-orange-deep">{feedback}</p>
    </div>
  );
}
