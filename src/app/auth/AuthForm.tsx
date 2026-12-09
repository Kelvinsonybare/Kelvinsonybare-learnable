"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";

export function AuthForm({ mode, next }: { mode: "signin" | "signup"; next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(mode === "signin" ? signIn : signUp, {});
  const signup = mode === "signup";
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next} />
      <Field id="email" name="email" type="email" label="Email" autoComplete="email" required />
      <Field
        id="password"
        name="password"
        type="password"
        label="Password"
        hint={signup ? "At least 8 characters." : undefined}
        autoComplete={signup ? "new-password" : "current-password"}
        required
        minLength={signup ? 8 : undefined}
      />
      {signup && (
        <label className="flex items-start gap-3 text-base">
          <input type="checkbox" name="adult" className="mt-1 size-6 accent-[var(--orange)]" />
          <span>I am a parent, guardian or teacher, aged 18 or over.</span>
        </label>
      )}
      {!signup && (
        <p className="-mt-2 text-right text-base">
          <Link href="/auth/forgot" className="font-semibold text-orange-deep underline underline-offset-4">Forgot password?</Link>
        </p>
      )}
      <FormMessage error={state.error} message={state.message} />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Please wait…" : signup ? "Create account" : "Sign in"}
      </Button>
      <p className="text-center text-base text-muted">
        {signup ? "Already have an account? " : "New to LearnAble? "}
        <Link href={signup ? `/auth?next=${encodeURIComponent(next)}` : "/auth?mode=signup"} className="font-semibold text-orange-deep underline underline-offset-4">
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
