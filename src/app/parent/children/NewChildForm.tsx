"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createChild, type FormState } from "@/app/actions";
import { AVATARS, LEVELS } from "@/content/avatars";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";
import { Pic } from "@/components/ui/Pic";

export function NewChildForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createChild, {});
  return (
    <form action={action} className="space-y-8">
      <Field id="display_name" name="display_name" label="Name or nickname" hint="A first name or nickname is enough. Please don't use a full name." maxLength={30} required autoComplete="off" />

      <fieldset>
        <legend className="font-display text-lg font-extrabold">Choose a picture</legend>
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-8">
          {AVATARS.map((a, i) => (
            <label key={a.id} className="cursor-pointer">
              <input type="radio" name="avatar" value={a.id} defaultChecked={i === 0} className="peer sr-only" />
              <span className="grid aspect-square place-items-center rounded-2xl border-2 border-line bg-surface text-4xl peer-checked:border-orange peer-checked:bg-orange-soft peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-[var(--focus)]">
                <Pic emoji={a.pic} />
              </span>
              <span className="mt-1 block text-center text-sm">{a.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-extrabold">Learning level</legend>
        <p className="text-base text-muted">Choose by what feels comfortable, not by age or school class. You can change it any time.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l, i) => (
            <label key={l.value} className="cursor-pointer">
              <input type="radio" name="learning_level" value={l.value} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block h-full rounded-2xl border-2 border-line bg-surface p-4 peer-checked:border-orange peer-checked:bg-orange-soft peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-[var(--focus)]">
                <span className="block font-display text-lg font-extrabold">{l.name}</span>
                <span className="block text-base text-muted">{l.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-start gap-3 rounded-2xl bg-sun-soft p-4 text-base">
        <input type="checkbox" name="consent" className="mt-1 size-6 shrink-0 accent-[var(--orange)]" />
        <span>
          I am this child's parent or guardian, or I have their parent's or guardian's permission, and I consent to LearnAble storing this nickname,
          picture choice, learning level and activity progress. I can delete the profile and all its data at any time.{" "}
          <Link href="/privacy" className="font-semibold underline underline-offset-4">Read how we protect children's data</Link>.
        </span>
      </label>

      <FormMessage error={state.error} />
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Create profile"}</Button>
    </form>
  );
}
