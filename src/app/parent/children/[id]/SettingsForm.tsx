"use client";

import { useActionState } from "react";
import { updateChild, type FormState } from "@/app/actions";
import { activities } from "@/content/activities";
import { LEVELS } from "@/content/avatars";
import { CATEGORIES, CATEGORY_INFO } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { FormMessage } from "@/components/ui/Field";
import { Pic } from "@/components/ui/Pic";

export function SettingsForm({ childId, level, assigned }: { childId: string; level: number; assigned: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateChild.bind(null, childId), {});
  return (
    <form action={action} className="space-y-8">
      <fieldset>
        <legend className="font-display text-xl font-extrabold">Learning level</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <label key={l.value} className="cursor-pointer">
              <input type="radio" name="learning_level" value={l.value} defaultChecked={l.value === level} className="peer sr-only" />
              <span className="block h-full rounded-2xl border-2 border-line bg-surface p-4 peer-checked:border-orange peer-checked:bg-orange-soft peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-[var(--focus)]">
                <span className="block font-display text-lg font-extrabold">{l.name}</span>
                <span className="block text-base text-muted">{l.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl font-extrabold">Practice activities</legend>
        <p className="text-base text-muted">Ticked activities appear first under “Today's practice”. Leave all unticked to let LearnAble suggest them.</p>
        {CATEGORIES.map((cat) => (
          <div key={cat} className="mt-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold"><Pic emoji={CATEGORY_INFO[cat].icon} /> {CATEGORY_INFO[cat].name}</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {activities.filter((a) => a.category === cat).map((a) => (
                <li key={a.id}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 border-line bg-surface px-4 py-2 has-[:checked]:border-green has-[:checked]:bg-green-soft">
                    <input type="checkbox" name="assigned" value={a.id} defaultChecked={assigned.includes(a.id)} className="size-6 shrink-0 accent-[var(--green-deep)]" />
                    <Pic emoji={a.icon} className="text-2xl" />
                    <span className="text-base"><span className="font-semibold">{a.title}</span><span className="block text-sm text-muted">{a.skill} · {LEVELS[a.level - 1].name}</span></span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </fieldset>

      <FormMessage error={state.error} message={state.message} />
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save changes"}</Button>
    </form>
  );
}
